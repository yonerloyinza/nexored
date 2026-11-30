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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const order_state_machine_service_1 = require("./order-state-machine.service");
const uuid_1 = require("uuid");
const jwt = require("jsonwebtoken");
let OrdersService = class OrdersService {
    constructor(prisma, stateMachine) {
        this.prisma = prisma;
        this.stateMachine = stateMachine;
    }
    async create(businessId, actor, dto) {
        return this.prisma.$transaction(async (tx) => {
            const itemIds = dto.items.map((i) => i.itemId);
            const items = await tx.item.findMany({
                where: { id: { in: itemIds }, business_id: businessId, is_active: true },
            });
            if (items.length !== itemIds.length) {
                throw new common_1.NotFoundException('One or more items not found or inactive');
            }
            for (const dtoItem of dto.items) {
                const item = items.find((i) => i.id === dtoItem.itemId);
                if (item.visibility === 'APPROVAL_REQUIRED' && actor?.role === 'AGENT') {
                    const member = await tx.businessMember.findUnique({
                        where: { business_id_user_id: { business_id: businessId, user_id: actor.id } },
                    });
                    if (!member || member.status !== 'ACTIVE') {
                        throw new common_1.ForbiddenException(`Item ${item.name} requires approval`);
                    }
                }
                if (item.type === 'PHYSICAL_PRODUCT') {
                    const available = item.stock_quantity - item.reserved_quantity;
                    if (available < dtoItem.quantity) {
                        throw new common_1.ConflictException(`Insufficient stock for ${item.name}. Available: ${available}`);
                    }
                }
            }
            let basePrice = 0;
            let commissionAmount = 0;
            const orderItems = dto.items.map((dtoItem) => {
                const item = items.find((i) => i.id === dtoItem.itemId);
                const unitPrice = item.base_price;
                const totalPrice = unitPrice * dtoItem.quantity;
                let itemCommission = 0;
                if (item.type === 'PHYSICAL_PRODUCT') {
                    const details = item.details;
                    if (details?.commission_type === 'PERCENT') {
                        itemCommission = Math.round(totalPrice * (details.commission_value || 0) / 100);
                    }
                    else if (details?.commission_type === 'FIXED') {
                        itemCommission = (details.commission_value || 0) * dtoItem.quantity;
                    }
                }
                else if (item.type === 'TICKET_PASSAGE') {
                    const details = item.details;
                    if (details?.commission_type === 'PERCENT') {
                        itemCommission = Math.round(totalPrice * (details.commission_value || 0) / 100);
                    }
                    else {
                        itemCommission = (details.commission_value || 0) * dtoItem.quantity;
                    }
                }
                else if (item.type === 'RESTAURANT_PROMO') {
                    const details = item.details;
                    itemCommission = 0;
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
                        ? item.details?.variants?.find((v) => v.sku === dtoItem.variantSku)?.name
                        : undefined,
                };
            });
            let agentId;
            if (dto.referralCode) {
                const refItem = await tx.item.findUnique({ where: { referral_code: dto.referralCode } });
                if (refItem) {
                    const agentMember = await tx.businessMember.findFirst({
                        where: { business_id: businessId, role: client_1.Role.AGENT, status: 'ACTIVE' },
                    });
                    if (agentMember)
                        agentId = agentMember.user_id;
                }
            }
            else if (actor?.role === 'AGENT') {
                agentId = actor.id;
            }
            const deliveryFee = dto.deliveryType === 'DELIVERY' ? 5000 : 0;
            const finalPrice = basePrice + deliveryFee;
            const currency = items[0].currency;
            const business = await tx.business.findUnique({ where: { id: businessId } });
            const ttlMinutes = items[0].ttl_minutes || business?.default_ttl_minutes || 120;
            const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);
            const orderId = (0, uuid_1.v4)();
            const qrToken = (0, uuid_1.v4)();
            const magicLinkToken = this.generateMagicLinkToken(orderId, businessId);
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
                    magic_link_expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
                    expires_at: expiresAt,
                    delivery_address: dto.deliveryAddress,
                    delivery_lat: dto.deliveryLat,
                    delivery_lng: dto.deliveryLng,
                    delivery_notes: dto.notes,
                    items: { create: orderItems },
                },
                include: { items: { include: { item: true } } },
            });
            for (const dtoItem of dto.items) {
                const item = items.find((i) => i.id === dtoItem.itemId);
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
            await tx.orderEvent.create({
                data: {
                    order_id: order.id,
                    business_id: businessId,
                    to_status: 'RESERVED',
                    actor_id: actor?.id || 'system',
                    actor_role: (actor?.role || 'OWNER'),
                    note: 'Order created',
                    device_timestamp: new Date(),
                },
            });
            await tx.chatThread.create({
                data: {
                    business_id: businessId,
                    order_id: order.id,
                    title: `Order ${order.id.slice(0, 8)}`,
                    participants: {
                        create: [
                            ...(order.customer_id ? [{ user_id: order.customer_id, role: 'CUSTOMER' }] : []),
                            ...(agentId ? [{ user_id: agentId, role: 'AGENT' }] : []),
                            ...(await tx.businessMember.findMany({
                                where: { business_id: businessId, role: { in: ['OWNER', 'CASHIER'] } },
                                select: { user_id: true },
                            })).map((m) => ({ user_id: m.user_id, role: 'BUSINESS' })),
                        ],
                    },
                },
            });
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
    async findById(businessId, orderId) {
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
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        return order;
    }
    async findMany(businessId, filters) {
        const where = { business_id: businessId };
        if (filters.status?.length)
            where.status = { in: filters.status };
        if (filters.userId) {
            if (filters.role === 'AGENT')
                where.agent_id = filters.userId;
            else if (filters.role === 'COURIER')
                where.courier_id = filters.userId;
            else if (filters.role === 'CASHIER')
                where.cashier_id = filters.userId;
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
        let nextCursor;
        if (orders.length > (filters.take || 20)) {
            const nextItem = orders.pop();
            nextCursor = nextItem.id;
        }
        return { items: orders, nextCursor };
    }
    async getPublicTicket(qrToken) {
        const order = await this.prisma.order.findUnique({
            where: { qr_token: qrToken },
            include: {
                items: { include: { item: true } },
                events: { orderBy: { created_at: 'asc' } },
                business: { select: { id: true, name: true, logo_url: true, phone: true, address: true } },
            },
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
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
    async getEvents(businessId, orderId) {
        return this.prisma.orderEvent.findMany({
            where: { order_id: orderId, business_id: businessId },
            orderBy: { created_at: 'asc' },
        });
    }
    generateMagicLinkToken(orderId, businessId) {
        const secret = process.env['MAGIC_LINK_SECRET'];
        return jwt.sign({ orderId, businessId, purpose: 'magic_link', jti: (0, uuid_1.v4)() }, secret, { expiresIn: '24h' });
    }
    verifyMagicLinkToken(token) {
        try {
            const secret = process.env['MAGIC_LINK_SECRET'];
            const payload = jwt.verify(token, secret);
            if (payload.purpose !== 'magic_link')
                return null;
            return { orderId: payload.orderId, businessId: payload.businessId };
        }
        catch {
            return null;
        }
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        order_state_machine_service_1.OrderStateMachine])
], OrdersService);
//# sourceMappingURL=orders.service.js.map