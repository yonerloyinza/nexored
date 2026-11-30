"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderStateMachine = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
var ScanType;
(function (ScanType) {
    ScanType["PICKUP"] = "PICKUP";
    ScanType["DELIVERY"] = "DELIVERY";
})(ScanType || (ScanType = {}));
const TRANSITIONS = [
    { from: 'RESERVED', to: 'AT_COUNTER', allowedRoles: ['CASHIER'], requiredDeliveryType: 'PICKUP' },
    { from: 'RESERVED', to: 'PAID', allowedRoles: ['CASHIER'], requiredDeliveryType: 'DELIVERY' },
    { from: 'RESERVED', to: 'EXPIRED', allowedRoles: ['SYSTEM'] },
    { from: 'RESERVED', to: 'CANCELLED', allowedRoles: ['CUSTOMER', 'CASHIER', 'AGENT', 'OWNER'] },
    { from: 'AT_COUNTER', to: 'PAID', allowedRoles: ['CASHIER'] },
    { from: 'AT_COUNTER', to: 'COMPLETED', allowedRoles: ['CASHIER'], requiredDeliveryType: 'PICKUP' },
    { from: 'AT_COUNTER', to: 'CANCELLED', allowedRoles: ['CASHIER', 'CUSTOMER', 'AGENT', 'OWNER'] },
    { from: 'PAID', to: 'IN_TRANSIT', allowedRoles: ['COURIER'], requiredDeliveryType: 'DELIVERY' },
    { from: 'PAID', to: 'COMPLETED', allowedRoles: ['CASHIER'], requiredDeliveryType: 'PICKUP' },
    { from: 'IN_TRANSIT', to: 'COMPLETED', allowedRoles: ['COURIER'] },
    { from: 'IN_TRANSIT', to: 'CANCELLED', allowedRoles: ['COURIER', 'OWNER', 'CASHIER'] },
];
let OrderStateMachine = class OrderStateMachine {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async transition(orderId, toStatus, actor, options) {
        return this.prisma.$transaction(async (tx) => {
            const order = await tx.order.findUnique({
                where: { id: orderId },
            });
            if (!order) {
                throw new common_1.NotFoundException('Order not found');
            }
            const fromStatus = order.status;
            const transition = this.findTransition(fromStatus, toStatus, actor.role, order.delivery_type);
            if (!transition) {
                throw new common_1.ConflictException(`Invalid transition from ${fromStatus} to ${toStatus} for role ${actor.role}`);
            }
            if (['COMPLETED', 'EXPIRED', 'CANCELLED'].includes(fromStatus)) {
                throw new common_1.ConflictException(`Order is already in terminal state: ${fromStatus}`);
            }
            const updatedOrder = await tx.order.update({
                where: { id: orderId },
                data: {
                    status: toStatus,
                    ...this.getTimestampFields(toStatus),
                },
            });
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
            await this.handleSideEffects(tx, order, fromStatus, toStatus, actor, options);
            return { order: updatedOrder, event };
        });
    }
    async scanQr(orderId, scanType, actor, qrToken, location) {
        const order = await this.prisma.order.findUnique({ where: { id: orderId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (order.qr_token !== qrToken)
            throw new common_1.ConflictException('Invalid QR code');
        if (scanType === 'PICKUP') {
            if (actor.role === 'CASHIER') {
                if (order.status !== 'RESERVED') {
                    throw new common_1.ConflictException('Order must be RESERVED for cashier pickup scan');
                }
                if (order.delivery_type !== 'PICKUP') {
                    throw new common_1.ConflictException('Order is not a pickup order');
                }
                return this.transition(orderId, 'AT_COUNTER', actor, {
                    metadata: { scan_type: 'PICKUP', location },
                });
            }
            else if (actor.role === 'COURIER') {
                if (order.status !== 'PAID') {
                    throw new common_1.ConflictException('Order must be PAID for courier pickup scan');
                }
                if (order.delivery_type !== 'DELIVERY') {
                    throw new common_1.ConflictException('Order is not a delivery order');
                }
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
        }
        else if (scanType === 'DELIVERY') {
            if (actor.role !== 'COURIER') {
                throw new common_1.ForbiddenException('Only couriers can perform delivery scan');
            }
            if (order.status !== 'IN_TRANSIT') {
                throw new common_1.ConflictException('Order must be IN_TRANSIT for delivery scan');
            }
            if (order.delivery_type !== 'DELIVERY') {
                throw new common_1.ConflictException('Order is not a delivery order');
            }
            return this.transition(orderId, 'COMPLETED', actor, {
                metadata: { scan_type: 'DELIVERY', location },
            });
        }
        throw new common_1.ForbiddenException('Invalid scan type for role');
    }
    async payAtCounter(orderId, actor, paymentData) {
        const order = await this.prisma.order.findUnique({ where: { id: orderId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (actor.role !== 'CASHIER') {
            throw new common_1.ForbiddenException('Only cashiers can process payments');
        }
        if (order.status !== 'AT_COUNTER' && !(order.status === 'RESERVED' && order.delivery_type === 'DELIVERY')) {
            throw new common_1.ConflictException('Order must be AT_COUNTER or RESERVED (delivery) for payment');
        }
        if (paymentData.amountReceived !== order.final_price) {
            throw new common_1.ConflictException('Amount received does not match final price');
        }
        return this.transition(orderId, order.delivery_type === 'DELIVERY' ? 'PAID' : 'COMPLETED', actor, {
            metadata: { payment_method: paymentData.paymentMethod, amount_received: paymentData.amountReceived },
        });
    }
    async cancel(orderId, actor, reason) {
        const order = await this.prisma.order.findUnique({ where: { id: orderId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        const allowedRoles = ['CUSTOMER', 'CASHIER', 'AGENT', 'OWNER'];
        if (!allowedRoles.includes(actor.role)) {
            throw new common_1.ForbiddenException('Not authorized to cancel this order');
        }
        if (actor.role === 'CUSTOMER' && order.customer_id !== actor.id) {
            throw new common_1.ForbiddenException('Cannot cancel another customer order');
        }
        return this.transition(orderId, 'CANCELLED', actor, { note: reason });
    }
    async expire(orderId) {
        const order = await this.prisma.order.findUnique({ where: { id: orderId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (order.status !== 'RESERVED') {
            return { message: 'Order not in RESERVED state, skipping expiration' };
        }
        return this.transition(orderId, 'EXPIRED', { id: 'system', role: client_1.Role.SYSTEM }, {
            note: 'Reservation expired (TTL reached)',
        });
    }
    findTransition(fromStatus, toStatus, actorRole, deliveryType) {
        const transitions = TRANSITIONS.filter((t) => {
            const fromMatch = Array.isArray(t.from) ? t.from.includes(fromStatus) : t.from === fromStatus;
            const toMatch = t.to === toStatus;
            const roleMatch = t.allowedRoles.includes(actorRole);
            const deliveryMatch = !t.requiredDeliveryType || t.requiredDeliveryType === deliveryType;
            return fromMatch && toMatch && roleMatch && deliveryMatch;
        });
        return transitions[0] || null;
    }
    getTimestampFields(status) {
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
    async handleSideEffects(tx, order, fromStatus, toStatus, actor, options) {
        if (['CANCELLED', 'EXPIRED'].includes(toStatus) && fromStatus === 'RESERVED') {
            await this.releaseStock(tx, order);
        }
        if (toStatus === 'PAID' && (fromStatus === 'AT_COUNTER' || fromStatus === 'RESERVED')) {
            await this.handleCommission(tx, order);
        }
        if (toStatus === 'COMPLETED' && fromStatus === 'IN_TRANSIT' && order.delivery_type === 'DELIVERY') {
            if (order.payment_method === 'COD') {
                await this.handleCourierCashCollection(tx, order);
            }
        }
    }
    async releaseStock(tx, order) {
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
                    previous_qty: 0,
                    new_qty: 0,
                },
            });
        }
    }
    async handleCommission(tx, order) {
        if (!order.agent_id || order.commission_amount <= 0)
            return;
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
        }
        else {
            await tx.wallet.update({
                where: { id: wallet.id },
                data: { held_balance: { increment: order.commission_amount } },
            });
        }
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
    async handleCourierCashCollection(tx, order) {
        if (!order.courier_id)
            return;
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
        }
        else {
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
    getValidTransitions(currentStatus, actorRole, deliveryType) {
        return TRANSITIONS
            .filter((t) => {
            const fromMatch = Array.isArray(t.from) ? t.from.includes(currentStatus) : t.from === currentStatus;
            const roleMatch = t.allowedRoles.includes(actorRole);
            const deliveryMatch = !t.requiredDeliveryType || t.requiredDeliveryType === deliveryType;
            return fromMatch && roleMatch && deliveryMatch;
        })
            .map((t) => t.to);
    }
};
exports.OrderStateMachine = OrderStateMachine;
exports.OrderStateMachine = OrderStateMachine = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrderStateMachine);
//# sourceMappingURL=order-state-machine.service.js.map