import { Injectable, NotFoundException, ForbiddenException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, OrderStatus, OrderDeliveryType, PaymentMethod, Currency, ItemType, Role } from '@prisma/client';
import { OrderStateMachine } from './order-state-machine.service';
import { v4 as uuidv4 } from 'uuid';
import * as jwt from 'jsonwebtoken';

interface CreateOrderDto {
  items: { itemId: string; quantity: number; variantSku?: string }[];
  deliveryType: OrderDeliveryType;
  customerPhone: string;
  customerName?: string;
  deliveryAddress?: string;
  deliveryLat?: number;
  deliveryLng?: number;
  notes?: string;
  referralCode?: string;
}

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private stateMachine: OrderStateMachine,
  ) {}

  async create(businessId: string, actor: { id: string; role: Role } | null, dto: CreateOrderDto) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Validate items and calculate pricing
      const itemIds = dto.items.map((i) => i.itemId);
      const items = await tx.item.findMany({
        where: { id: { in: itemIds }, business_id: businessId, is_active: true },
      });

      if (items.length !== itemIds.length) {
        throw new NotFoundException('One or more items not found or inactive');
      }

      // 2. Check stock and visibility
      for (const dtoItem of dto.items) {
        const item = items.find((i) => i.id === dtoItem.itemId)!;
        
        if (item.visibility === 'APPROVAL_REQUIRED' && actor?.role === 'AGENT') {
          // Check if agent has access
          const member = await tx.businessMember.findUnique({
            where: { business_id_user_id: { business_id: businessId, user_id: actor.id } },
          });
          if (!member || member.status !== 'ACTIVE') {
            throw new ForbiddenException(`Item ${item.name} requires approval`);
          }
        }

        if (item.type === 'PHYSICAL_PRODUCT') {
          const available = item.stock_quantity - item.reserved_quantity;
          if (available < dtoItem.quantity) {
            throw new ConflictException(`Insufficient stock for ${item.name}. Available: ${available}`);
          }
        }
      }

      // 3. Calculate pricing
      let basePrice = 0;
      let commissionAmount = 0;

      const orderItems = dto.items.map((dtoItem) => {
        const item = items.find((i) => i.id === dtoItem.itemId)!;
        const unitPrice = item.base_price; // Base price in minor units
        const totalPrice = unitPrice * dtoItem.quantity;

        // Commission calculation based on item type
        let itemCommission = 0;
        if (item.type === 'PHYSICAL_PRODUCT') {
          // Fixed commission or percentage from item details
          const details = item.details as any;
          if (details?.commission_type === 'PERCENT') {
            itemCommission = Math.round(totalPrice * (details.commission_value || 0) / 100);
          } else if (details?.commission_type === 'FIXED') {
            itemCommission = (details.commission_value || 0) * dtoItem.quantity;
          }
        } else if (item.type === 'TICKET_PASSAGE') {
          const details = item.details as any;
          if (details?.commission_type === 'PERCENT') {
            itemCommission = Math.round(totalPrice * (details.commission_value || 0) / 100);
          } else {
            itemCommission = (details.commission_value || 0) * dtoItem.quantity;
          }
        } else if (item.type === 'RESTAURANT_PROMO') {
          const details = item.details as any;
          // Commission calculated at completion based on actual bill
          itemCommission = 0; // Will be calculated later
        }

        basePrice += totalPrice;
        commissionAmount += itemCommission;

        return {
          item_id: item.id,
          quantity: dtoItem.quantity,
          unit_price: unitPrice,
          total_price: totalPrice,
          currency: item.currency,
          variant_sku: dtoItem.variantSku,
          variant_name: item.type === 'PHYSICAL_PRODUCT' 
            ? (item.details as any)?.variants?.find((v: any) => v.sku === dtoItem.variantSku)?.name 
            : undefined,
        };
      });

      // 4. Determine agent (from referral code or actor)
      let agentId: string | undefined;
      if (dto.referralCode) {
        const refItem = await tx.item.findUnique({ where: { referral_code: dto.referralCode } });
        if (refItem) {
          // Find agent who owns this referral code
          const agentMember = await tx.businessMember.findFirst({
            where: { business_id: businessId, role: Role.AGENT, status: 'ACTIVE' },
          });
          if (agentMember) agentId = agentMember.user_id;
        }
      } else if (actor?.role === 'AGENT') {
        agentId = actor.id;
      }

      // 5. Delivery fee
      const deliveryFee = dto.deliveryType === 'DELIVERY' ? 5000 : 0; // 50.00 default

      // 6. Final price (what customer pays)
      const finalPrice = basePrice + deliveryFee; // Commission is hidden from customer

      // 7. Currency (use first item's currency, all should match)
      const currency = items[0]!.currency;

      // 8. TTL and expiry
      const business = await tx.business.findUnique({ where: { id: businessId } });
      const ttlMinutes = items[0]!.ttl_minutes || business?.default_ttl_minutes || 120;
      const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);

      // 9. Generate tokens
      const orderId = uuidv4();
      const qrToken = uuidv4();
      const magicLinkToken = this.generateMagicLinkToken(orderId, businessId);

      // 10. Create order
      const order = await tx.order.create({
        data: {
          id: orderId,
          business_id: businessId,
          customer_phone: dto.customerPhone,
          customer_name: dto.customerName,
          agent_id: agentId,
          base_price: basePrice,
          final_price: finalPrice,
          commission_amount: commissionAmount,
          delivery_fee: deliveryFee,
          currency,
          delivery_type: dto.deliveryType,
          qr_token: qrToken,
          magic_link_token: magicLinkToken,
          magic_link_expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h
          expires_at: expiresAt,
          delivery_address: dto.deliveryAddress,
          delivery_lat: dto.deliveryLat,
          delivery_lng: dto.deliveryLng,
          delivery_notes: dto.notes,
          items: { create: orderItems },
        },
        include: { items: { include: { item: true } } },
      });

      // 11. Reserve stock for PHYSICAL_PRODUCT
      for (const dtoItem of dto.items) {
        const item = items.find((i) => i.id === dtoItem.itemId)!;
        if (item.type === 'PHYSICAL_PRODUCT') {
          await tx.item.update({
            where: { id: item.id },
            data: { reserved_quantity: { increment: dtoItem.quantity } },
          });

          await tx.stockEvent.create({
            data: {
              item_id: item.id,
              business_id: businessId,
              change: -dtoItem.quantity,
              reason: 'reservation',
              reference_id: order.id,
              previous_qty: item.reserved_quantity,
              new_qty: item.reserved_quantity + dtoItem.quantity,
            },
          });
        }
      }

      // 12. Create initial order event
      await tx.orderEvent.create({
        data: {
          order_id: order.id,
          business_id: businessId,
          to_status: 'RESERVED',
          actor_id: actor?.id || 'system',
          actor_role: (actor?.role || 'OWNER') as any,
          note: 'Order created',
          device_timestamp: new Date(),
        },
      });

      // 13. Create chat thread
      await tx.chatThread.create({
        data: {
          business_id: businessId,
          order_id: order.id,
          title: `Order ${order.id.slice(0, 8)}`,
          participants: {
            create: [
              ...(order.customer_id ? [{ user_id: order.customer_id, role: 'CUSTOMER' as any }] : []),
              ...(agentId ? [{ user_id: agentId, role: 'AGENT' as any }] : []),
              ...(await tx.businessMember.findMany({
                where: { business_id: businessId, role: { in: ['OWNER', 'CASHIER'] } },
                select: { user_id: true },
              })).map((m) => ({ user_id: m.user_id, role: 'BUSINESS' as any })),
            ],
          },
        },
      });

      // 14. Schedule TTL expiration job (via worker)
      // TTL expiration handled by InsForge Edge Function (scheduled separately)

      return {
        orderId: order.id,
        qrToken: order.qr_token,
        magicLinkToken: order.magic_link_token,
        magicLinkUrl: `${process.env['PWA_URL']}/t/${order.magic_link_token}`,
        expiresAt: order.expires_at,
        pricing: {
          basePrice: order.base_price,
          commissionAmount: order.commission_amount,
          deliveryFee: order.delivery_fee,
          finalPrice: order.final_price,
          currency: order.currency,
        },
        status: order.status,
      };
    });
  }

  async findById(businessId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, business_id: businessId },
      include: {
        items: { include: { item: true } },
        events: { orderBy: { created_at: 'asc' }, take: 50 },
        customer: { select: { id: true, phone: true, full_name: true } },
        agent: { select: { id: true, full_name: true } },
        courier: { select: { id: true, full_name: true } },
        cashier: { select: { id: true, full_name: true } },
        chat_thread: true,
      },
    });

    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async findMany(businessId: string, filters: {
    status?: OrderStatus[];
    role?: Role;
    userId?: string;
    take?: number;
    cursor?: string;
  }) {
    const where: Prisma.OrderWhereInput = { business_id: businessId };

    if (filters.status?.length) where.status = { in: filters.status };
    if (filters.userId) {
      if (filters.role === 'AGENT') where.agent_id = filters.userId;
      else if (filters.role === 'COURIER') where.courier_id = filters.userId;
      else if (filters.role === 'CASHIER') where.cashier_id = filters.userId;
    }

    const orders = await this.prisma.order.findMany({
      where,
      orderBy: { created_at: 'desc' },
      take: (filters.take || 20) + 1,
      cursor: filters.cursor ? { id: filters.cursor } : undefined,
      include: {
        items: { include: { item: true } },
        events: { orderBy: { created_at: 'asc' }, take: 1 },
      },
    });

    let nextCursor: string | undefined;
    if (orders.length > (filters.take || 20)) {
      const nextItem = orders.pop();
      nextCursor = nextItem!.id;
    }

    return { items: orders, nextCursor };
  }

  async getPublicTicket(qrToken: string) {
    const order = await this.prisma.order.findUnique({
      where: { qr_token: qrToken },
      include: {
        items: { include: { item: true } },
        events: { orderBy: { created_at: 'asc' } },
        business: { select: { id: true, name: true, logo_url: true, phone: true, address: true } },
      },
    });

    if (!order) throw new NotFoundException('Order not found');

    // Don't expose sensitive financial data
    return {
      order: {
        id: order.id,
        status: order.status,
        delivery_type: order.delivery_type,
        customer_name: order.customer_name,
        customer_phone: order.customer_phone,
        items: order.items.map((oi) => ({
          name: oi.item.name,
          quantity: oi.quantity,
          unit_price: oi.unit_price,
          total_price: oi.total_price,
          currency: oi.currency,
        })),
        final_price: order.final_price,
        currency: order.currency,
        expires_at: order.expires_at,
        created_at: order.created_at,
        delivery_address: order.delivery_address,
        delivery_notes: order.delivery_notes,
      },
      business: order.business,
      qrToken: order.qr_token,
      trackingUrl: `${process.env['API_URL']}/socket.io`,
    };
  }

  async getEvents(businessId: string, orderId: string) {
    return this.prisma.orderEvent.findMany({
      where: { order_id: orderId, business_id: businessId },
      orderBy: { created_at: 'asc' },
    });
  }

  private generateMagicLinkToken(orderId: string, businessId: string): string {
    const secret = process.env['MAGIC_LINK_SECRET'] as string;
    return jwt.sign(
      { orderId, businessId, purpose: 'magic_link', jti: uuidv4() },
      secret,
      { expiresIn: '24h' },
    );
  }

  verifyMagicLinkToken(token: string): { orderId: string; businessId: string } | null {
    try {
      const secret = process.env['MAGIC_LINK_SECRET'] as string;
      const payload = jwt.verify(token, secret) as any;
      if (payload.purpose !== 'magic_link') return null;
      return { orderId: payload.orderId, businessId: payload.businessId };
    } catch {
      return null;
    }
  }
}
