import { Injectable, ConflictException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, OrderStatus, Role, OrderDeliveryType } from '@prisma/client';

enum ScanType { PICKUP = 'PICKUP', DELIVERY = 'DELIVERY' }

interface StateTransition {
  from: OrderStatus | OrderStatus[];
  to: OrderStatus;
  allowedRoles: (Role | string)[];
  requiredDeliveryType?: OrderDeliveryType;
}

const TRANSITIONS: StateTransition[] = [
  // RESERVED transitions
  { from: 'RESERVED', to: 'AT_COUNTER', allowedRoles: ['CASHIER'], requiredDeliveryType: 'PICKUP' },
  { from: 'RESERVED', to: 'PAID', allowedRoles: ['CASHIER'], requiredDeliveryType: 'DELIVERY' },
  { from: 'RESERVED', to: 'EXPIRED', allowedRoles: ['SYSTEM'] },
  { from: 'RESERVED', to: 'CANCELLED', allowedRoles: ['CUSTOMER', 'CASHIER', 'AGENT', 'OWNER'] },

  // AT_COUNTER transitions
  { from: 'AT_COUNTER', to: 'PAID', allowedRoles: ['CASHIER'] },
  { from: 'AT_COUNTER', to: 'COMPLETED', allowedRoles: ['CASHIER'], requiredDeliveryType: 'PICKUP' },
  { from: 'AT_COUNTER', to: 'CANCELLED', allowedRoles: ['CASHIER', 'CUSTOMER', 'AGENT', 'OWNER'] },

  // PAID transitions
  { from: 'PAID', to: 'IN_TRANSIT', allowedRoles: ['COURIER'], requiredDeliveryType: 'DELIVERY' },
  { from: 'PAID', to: 'COMPLETED', allowedRoles: ['CASHIER'], requiredDeliveryType: 'PICKUP' },

  // IN_TRANSIT transitions
  { from: 'IN_TRANSIT', to: 'COMPLETED', allowedRoles: ['COURIER'] },
  { from: 'IN_TRANSIT', to: 'CANCELLED', allowedRoles: ['COURIER', 'OWNER', 'CASHIER'] },

  // Terminal states (no transitions)
  // COMPLETED, EXPIRED, CANCELLED
];

@Injectable()
export class OrderStateMachine {
  constructor(private prisma: PrismaService) {}

  /**
   * Validate and execute a state transition
   */
  async transition(orderId: string, toStatus: OrderStatus, actor: { id: string; role: Role }, options?: {
    note?: string;
    metadata?: Record<string, any>;
    deviceTimestamp?: Date;
    scanType?: ScanType;
  }): Promise<{ order: any; event: any }> {
    return this.prisma.$transaction(async (tx) => {
      // 1. Get current order with lock
      const order = await tx.order.findUnique({
        where: { id: orderId },
      });

      if (!order) {
        throw new NotFoundException('Order not found');
      }

      const fromStatus = order.status;

      // 2. Check if transition is valid
      const transition = this.findTransition(fromStatus, toStatus, actor.role, order.delivery_type);
      if (!transition) {
        throw new ConflictException(
          `Invalid transition from ${fromStatus} to ${toStatus} for role ${actor.role}`,
        );
      }

      // 3. Check if terminal state
      if (['COMPLETED', 'EXPIRED', 'CANCELLED'].includes(fromStatus)) {
        throw new ConflictException(`Order is already in terminal state: ${fromStatus}`);
      }

      // 4. Execute transition
      const updatedOrder = await tx.order.update({
        where: { id: orderId },
        data: {
          status: toStatus,
          ...this.getTimestampFields(toStatus),
        },
      });

      // 5. Create immutable order event
      const event = await tx.orderEvent.create({
        data: {
          order_id: orderId,
          business_id: order.business_id,
          from_status: fromStatus,
          to_status: toStatus,
          actor_id: actor.id,
          actor_role: actor.role,
          note: options?.note,
          metadata: options?.metadata,
          device_timestamp: options?.deviceTimestamp || new Date(),
        },
      });

      // 6. Handle side effects
      await this.handleSideEffects(tx, order, fromStatus, toStatus, actor, options);

      return { order: updatedOrder, event };
    });
  }

  /**
   * Scan QR - handles both pickup (cashier) and delivery (courier) scans
   */
  async scanQr(orderId: string, scanType: ScanType, actor: { id: string; role: Role }, qrToken: string, location?: { lat: number; lng: number }) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found');
    if (order.qr_token !== qrToken) throw new ConflictException('Invalid QR code');

    if (scanType === 'PICKUP') {
      // Cashier scans for pickup, or Courier scans for pickup (Scan #1)
      if (actor.role === 'CASHIER') {
        if (order.status !== 'RESERVED') {
          throw new ConflictException('Order must be RESERVED for cashier pickup scan');
        }
        if (order.delivery_type !== 'PICKUP') {
          throw new ConflictException('Order is not a pickup order');
        }
        return this.transition(orderId, 'AT_COUNTER', actor, {
          metadata: { scan_type: 'PICKUP', location },
        });
      } else if (actor.role === 'COURIER') {
        if (order.status !== 'PAID') {
          throw new ConflictException('Order must be PAID for courier pickup scan');
        }
        if (order.delivery_type !== 'DELIVERY') {
          throw new ConflictException('Order is not a delivery order');
        }
        // Assign courier if not assigned
        if (!order.courier_id) {
          await this.prisma.order.update({
            where: { id: orderId },
            data: { courier_id: actor.id },
          });
        }
        return this.transition(orderId, 'IN_TRANSIT', actor, {
          metadata: { scan_type: 'PICKUP', location },
        });
      }
    } else if (scanType === 'DELIVERY') {
      // Courier scans for delivery (Scan #2)
      if (actor.role !== 'COURIER') {
        throw new ForbiddenException('Only couriers can perform delivery scan');
      }
      if (order.status !== 'IN_TRANSIT') {
        throw new ConflictException('Order must be IN_TRANSIT for delivery scan');
      }
      if (order.delivery_type !== 'DELIVERY') {
        throw new ConflictException('Order is not a delivery order');
      }
      return this.transition(orderId, 'COMPLETED', actor, {
        metadata: { scan_type: 'DELIVERY', location },
      });
    }

    throw new ForbiddenException('Invalid scan type for role');
  }

  /**
   * Process payment at counter
   */
  async payAtCounter(orderId: string, actor: { id: string; role: Role }, paymentData: {
    paymentMethod: 'CASH' | 'CARD' | 'TRANSFER' | 'WALLET' | 'COD';
    amountReceived: number;
  }) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found');

    if (actor.role !== 'CASHIER') {
      throw new ForbiddenException('Only cashiers can process payments');
    }

    if (order.status !== 'AT_COUNTER' && !(order.status === 'RESERVED' && order.delivery_type === 'DELIVERY')) {
      throw new ConflictException('Order must be AT_COUNTER or RESERVED (delivery) for payment');
    }

    if (paymentData.amountReceived !== order.final_price) {
      throw new ConflictException('Amount received does not match final price');
    }

    return this.transition(orderId, order.delivery_type === 'DELIVERY' ? 'PAID' : 'COMPLETED', actor, {
      metadata: { payment_method: paymentData.paymentMethod, amount_received: paymentData.amountReceived },
    });
  }

  /**
   * Cancel order (by customer, cashier, agent, or owner)
   */
  async cancel(orderId: string, actor: { id: string; role: Role }, reason: string) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found');

    const allowedRoles: (Role | string)[] = ['CUSTOMER', 'CASHIER', 'AGENT', 'OWNER'];
    if (!allowedRoles.includes(actor.role)) {
      throw new ForbiddenException('Not authorized to cancel this order');
    }

    // Customer can only cancel their own orders
    if ((actor.role as string) === 'CUSTOMER' && order.customer_id !== actor.id) {
      throw new ForbiddenException('Cannot cancel another customer order');
    }

    return this.transition(orderId, 'CANCELLED', actor, { note: reason });
  }

  /**
   * Expire order (system/TLL worker)
   */
  async expire(orderId: string) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found');

    if (order.status !== 'RESERVED') {
      return { message: 'Order not in RESERVED state, skipping expiration' };
    }

    return this.transition(orderId, 'EXPIRED', { id: 'system', role: Role.SYSTEM }, {
      note: 'Reservation expired (TTL reached)',
    });
  }

  private findTransition(
    fromStatus: OrderStatus,
    toStatus: OrderStatus,
    actorRole: Role,
    deliveryType: OrderDeliveryType,
  ): StateTransition | null {
    const transitions = TRANSITIONS.filter((t) => {
      const fromMatch = Array.isArray(t.from) ? t.from.includes(fromStatus) : t.from === fromStatus;
      const toMatch = t.to === toStatus;
      const roleMatch = t.allowedRoles.includes(actorRole);
      const deliveryMatch = !t.requiredDeliveryType || t.requiredDeliveryType === deliveryType;
      return fromMatch && toMatch && roleMatch && deliveryMatch;
    });

    return transitions[0] || null;
  }

  private getTimestampFields(status: OrderStatus): Partial<{ paid_at: Date; completed_at: Date; cancelled_at: Date }> {
    const now = new Date();
    switch (status) {
      case 'PAID':
        return { paid_at: now };
      case 'COMPLETED':
        return { completed_at: now };
      case 'CANCELLED':
        return { cancelled_at: now };
      default:
        return {};
    }
  }

  private async handleSideEffects(
    tx: Prisma.TransactionClient,
    order: any,
    fromStatus: OrderStatus,
    toStatus: OrderStatus,
    actor: { id: string; role: Role },
    options?: any,
  ): Promise<void> {
    // Stock release on cancellation/expiration
    if (['CANCELLED', 'EXPIRED'].includes(toStatus) && fromStatus === 'RESERVED') {
      await this.releaseStock(tx, order);
    }

    // Commission handling on PAID
    if (toStatus === 'PAID' && (fromStatus === 'AT_COUNTER' || fromStatus === 'RESERVED')) {
      await this.handleCommission(tx, order);
    }

    // Courier cash collection on DELIVERY completion
    if (toStatus === 'COMPLETED' && fromStatus === 'IN_TRANSIT' && order.delivery_type === 'DELIVERY') {
      // If COD, money goes to courier's CASH wallet
      if (order.payment_method === 'COD') {
        await this.handleCourierCashCollection(tx, order);
      }
    }

    // Commission release after guarantee period (handled by worker)
  }

  private async releaseStock(tx: Prisma.TransactionClient, order: any): Promise<void> {
    const items = order.items || [];
    for (const item of items) {
      await tx.item.update({
        where: { id: item.item_id },
        data: { reserved_quantity: { decrement: item.quantity } },
      });

      await tx.stockEvent.create({
        data: {
          item_id: item.item_id,
          business_id: order.business_id,
          change: item.quantity,
          reason: order.status === 'CANCELLED' ? 'cancellation' : 'ttl_expired',
          reference_id: order.id,
          previous_qty: 0, // Would need to fetch current
          new_qty: 0,
        },
      });
    }
  }

  private async handleCommission(tx: Prisma.TransactionClient, order: any): Promise<void> {
    if (!order.agent_id || order.commission_amount <= 0) return;

    // Find or create agent's commission wallet
    let wallet = await tx.wallet.findUnique({
      where: {
        business_id_user_id_type_currency: {
          business_id: order.business_id,
          user_id: order.agent_id,
          type: 'COMMISSION',
          currency: order.currency,
        },
      },
    });

    if (!wallet) {
      wallet = await tx.wallet.create({
        data: {
          business_id: order.business_id,
          user_id: order.agent_id,
          type: 'COMMISSION',
          currency: order.currency,
          held_balance: order.commission_amount,
        },
      });
    } else {
      await tx.wallet.update({
        where: { id: wallet.id },
        data: { held_balance: { increment: order.commission_amount } },
      });
    }

    // Create wallet transaction
    await tx.walletTransaction.create({
      data: {
        wallet_id: wallet.id,
        business_id: order.business_id,
        user_id: order.agent_id,
        type: 'COMMISSION',
        currency: order.currency,
        amount: order.commission_amount,
        balance_after: wallet.held_balance + order.commission_amount,
        reason: 'commission_earned',
        reference_id: order.id,
        reference_type: 'order',
        idempotency_key: `commission_${order.id}`,
      },
    });
  }

  private async handleCourierCashCollection(tx: Prisma.TransactionClient, order: any): Promise<void> {
    if (!order.courier_id) return;

    // Find or create courier's cash wallet
    let wallet = await tx.wallet.findUnique({
      where: {
        business_id_user_id_type_currency: {
          business_id: order.business_id,
          user_id: order.courier_id,
          type: 'CASH',
          currency: order.currency,
        },
      },
    });

    if (!wallet) {
      wallet = await tx.wallet.create({
        data: {
          business_id: order.business_id,
          user_id: order.courier_id,
          type: 'CASH',
          currency: order.currency,
          balance: order.final_price,
        },
      });
    } else {
      await tx.wallet.update({
        where: { id: wallet.id },
        data: { balance: { increment: order.final_price } },
      });
    }

    await tx.walletTransaction.create({
      data: {
        wallet_id: wallet.id,
        business_id: order.business_id,
        user_id: order.courier_id,
        type: 'CASH',
        currency: order.currency,
        amount: order.final_price,
        balance_after: wallet.balance + order.final_price,
        reason: 'cash_collected',
        reference_id: order.id,
        reference_type: 'order',
        idempotency_key: `cash_collect_${order.id}`,
      },
    });
  }

  /**
   * Get valid transitions for current state and role
   */
  getValidTransitions(currentStatus: OrderStatus, actorRole: Role, deliveryType: OrderDeliveryType): OrderStatus[] {
    return TRANSITIONS
      .filter((t) => {
        const fromMatch = Array.isArray(t.from) ? t.from.includes(currentStatus) : t.from === currentStatus;
        const roleMatch = t.allowedRoles.includes(actorRole);
        const deliveryMatch = !t.requiredDeliveryType || t.requiredDeliveryType === deliveryType;
        return fromMatch && roleMatch && deliveryMatch;
      })
      .map((t) => t.to);
  }
}