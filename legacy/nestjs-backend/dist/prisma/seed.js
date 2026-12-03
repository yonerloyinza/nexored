"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const argon2 = require("argon2");
const uuid_1 = require("uuid");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting database seed...');
    if (process.env.NODE_ENV === 'development') {
        console.log('🧹 Cleaning existing data...');
        await prisma.$transaction([
            prisma.securityEvent.deleteMany(),
            prisma.chatMessage.deleteMany(),
            prisma.chatParticipant.deleteMany(),
            prisma.chatThread.deleteMany(),
            prisma.broadcastMessage.deleteMany(),
            prisma.walletTransaction.deleteMany(),
            prisma.wallet.deleteMany(),
            prisma.settlement.deleteMany(),
            prisma.orderEvent.deleteMany(),
            prisma.orderItem.deleteMany(),
            prisma.order.deleteMany(),
            prisma.stockEvent.deleteMany(),
            prisma.item.deleteMany(),
            prisma.businessMember.deleteMany(),
            prisma.business.deleteMany(),
            prisma.refreshToken.deleteMany(),
            prisma.otpVerification.deleteMany(),
            prisma.reputationScore.deleteMany(),
            prisma.user.deleteMany(),
        ]);
    }
    console.log('👥 Creating users...');
    const passwordHash = await argon2.hash('password123');
    const owner = await prisma.user.create({
        data: {
            email: 'owner@cafecentral.com',
            phone: '+5351234567',
            password_hash: passwordHash,
            full_name: 'Carlos Owner',
            avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos',
        },
    });
    const cashier = await prisma.user.create({
        data: {
            email: 'cashier@cafecentral.com',
            phone: '+5352345678',
            password_hash: passwordHash,
            full_name: 'Ana Cajera',
            avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ana',
        },
    });
    const agent = await prisma.user.create({
        data: {
            email: 'maria@agent.com',
            phone: '+5359876543',
            password_hash: passwordHash,
            full_name: 'María Agente',
            avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
        },
    });
    const courier = await prisma.user.create({
        data: {
            email: 'juan@courier.com',
            phone: '+5355555555',
            password_hash: passwordHash,
            full_name: 'Juan Mensajero',
            avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=juan',
        },
    });
    const customer1 = await prisma.user.create({
        data: {
            email: 'cliente1@email.com',
            phone: '+5351111111',
            password_hash: passwordHash,
            full_name: 'Pedro Cliente',
            avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pedro',
        },
    });
    const customer2 = await prisma.user.create({
        data: {
            phone: '+5352222222',
            password_hash: passwordHash,
            full_name: 'Laura Clienta',
            avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=laura',
        },
    });
    console.log('🏪 Creating business...');
    const business = await prisma.business.create({
        data: {
            name: 'Café Central',
            slug: 'cafe-central',
            description: 'El mejor café de La Habana, con ambiente colonial y wifi gratis.',
            logo_url: 'https://r2.nexored.app/businesses/cafe-central/logo.webp',
            cover_url: 'https://r2.nexored.app/businesses/cafe-central/cover.webp',
            address: 'Calle Obispo #158, Habana Vieja, La Habana',
            latitude: 23.1367,
            longitude: -82.3589,
            phone: '+5378765432',
            email: 'info@cafecentral.com',
            website: 'https://cafecentral.com',
            timezone: 'America/Havana',
            currency_list: [client_1.Currency.CUP, client_1.Currency.USD],
            default_ttl_minutes: 120,
            guarantee_days: 7,
            catalog_visibility: client_1.ItemVisibility.PUBLIC,
        },
    });
    await prisma.businessMember.createMany({
        data: [
            { business_id: business.id, user_id: owner.id, role: client_1.Role.OWNER, status: client_1.BusinessMemberStatus.ACTIVE },
            { business_id: business.id, user_id: cashier.id, role: client_1.Role.CASHIER, status: client_1.BusinessMemberStatus.ACTIVE },
            { business_id: business.id, user_id: agent.id, role: client_1.Role.AGENT, status: client_1.BusinessMemberStatus.ACTIVE },
            { business_id: business.id, user_id: courier.id, role: client_1.Role.COURIER, status: client_1.BusinessMemberStatus.ACTIVE },
        ],
    });
    for (const currency of [client_1.Currency.CUP, client_1.Currency.USD]) {
        await prisma.wallet.create({
            data: { business_id: business.id, user_id: agent.id, type: client_1.WalletType.COMMISSION, currency },
        });
        await prisma.wallet.create({
            data: { business_id: business.id, user_id: courier.id, type: client_1.WalletType.CASH, currency },
        });
    }
    console.log('📦 Creating items...');
    const cafeItem = await prisma.item.create({
        data: {
            business_id: business.id,
            type: client_1.ItemType.PHYSICAL_PRODUCT,
            name: 'Café Premium 250g',
            description: 'Café de altura cubano, tueste medio, notas a chocolate y cítricos. Molido o en grano.',
            base_price: 45000,
            currency: client_1.Currency.CUP,
            stock_quantity: 100,
            ttl_minutes: 120,
            visibility: client_1.ItemVisibility.PUBLIC,
            details: {
                variants: [
                    { sku: 'CAFE-250-MOLIDO', name: 'Molido', price_adjustment: 0, stock: 60 },
                    { sku: 'CAFE-250-GRANO', name: 'En Grano', price_adjustment: 500, stock: 40 },
                ],
                images: [
                    'https://r2.nexored.app/items/cafe-molido.webp',
                    'https://r2.nexored.app/items/cafe-grano.webp',
                ],
            },
            marketing_images: [
                'https://r2.nexored.app/marketing/cafe-promo-1.webp',
                'https://r2.nexored.app/marketing/cafe-promo-2.webp',
            ],
            marketing_pdf_url: 'https://r2.nexored.app/marketing/cafe-catalogo.pdf',
            marketing_copy: '☕ ¡Despierta con el mejor café de Cuba! Café Premium 250g - Tueste artesanal, sabor inigualable. Pide el tuyo hoy.',
            referral_code: 'CAFE001',
        },
    });
    const shirtItem = await prisma.item.create({
        data: {
            business_id: business.id,
            type: client_1.ItemType.PHYSICAL_PRODUCT,
            name: 'Camiseta Café Central',
            description: 'Camiseta 100% algodón orgánico, diseño exclusivo del logo vintage.',
            base_price: 35000,
            currency: client_1.Currency.CUP,
            stock_quantity: 50,
            ttl_minutes: 120,
            visibility: client_1.ItemVisibility.PUBLIC,
            details: {
                variants: [
                    { sku: 'SHIRT-S', name: 'Talla S', price_adjustment: 0, stock: 10 },
                    { sku: 'SHIRT-M', name: 'Talla M', price_adjustment: 0, stock: 15 },
                    { sku: 'SHIRT-L', name: 'Talla L', price_adjustment: 0, stock: 15 },
                    { sku: 'SHIRT-XL', name: 'Talla XL', price_adjustment: 1000, stock: 10 },
                ],
                images: ['https://r2.nexored.app/items/camiseta.webp'],
            },
            marketing_images: ['https://r2.nexored.app/marketing/camiseta-promo.webp'],
            marketing_copy: '👕 Lleva el estilo de Café Central contigo. Camiseta edición limitada.',
            referral_code: 'SHIRT001',
        },
    });
    const busTicketItem = await prisma.item.create({
        data: {
            business_id: business.id,
            type: client_1.ItemType.TICKET_PASSAGE,
            name: 'Pasaje Habana → Santiago de Cuba',
            description: 'Autobús VIP con aire acondicionado, wifi, baño y servicio de refrescos. Salida 6:00 AM, llegada 6:00 PM.',
            base_price: 120000,
            currency: client_1.Currency.CUP,
            stock_quantity: 40,
            ttl_minutes: 180,
            visibility: client_1.ItemVisibility.PUBLIC,
            details: {
                required_fields: [
                    { name: 'full_name', type: 'text', required: true, label: 'Nombre Completo' },
                    { name: 'id_number', type: 'text', required: true, label: 'Número de Carné de Identidad' },
                    { name: 'phone', type: 'text', required: true, label: 'Teléfono de Contacto' },
                    { name: 'travel_date', type: 'date', required: true, label: 'Fecha de Viaje' },
                    { name: 'seat_preference', type: 'select', required: false, label: 'Preferencia de Asiento', options: ['Ventana', 'Pasillo', 'Cualquiera'] },
                ],
                ticket_template_url: 'https://r2.nexored.app/templates/ticket-bus-vip.pdf',
            },
            marketing_images: ['https://r2.nexored.app/marketing/bus-ticket-promo.webp'],
            marketing_copy: '🚌 Viaja cómodo a Santiago. Bus VIP directo, sale 6:00 AM. Reserva tu asiento ahora.',
            referral_code: 'BUS001',
        },
    });
    const lunchPromoItem = await prisma.item.create({
        data: {
            business_id: business.id,
            type: client_1.ItemType.RESTAURANT_PROMO,
            name: 'Almuerzo Ejecutivo 2x1',
            description: 'Plato principal + postre + bebida por el precio de 1 plato. Válido de lunes a viernes 12:00-15:00.',
            base_price: 80000,
            currency: client_1.Currency.CUP,
            stock_quantity: 20,
            ttl_minutes: 240,
            visibility: client_1.ItemVisibility.PUBLIC,
            details: {
                benefit_description: 'Plato principal a elegir (pollo, pescado o vegetariano) + postre del día + bebida natural o refresco. Presentando QR en mesa.',
                daily_cap: 20,
                commission_type: 'PERCENT',
                commission_value: 15,
            },
            marketing_images: ['https://r2.nexored.app/marketing/almuerzo-promo.webp'],
            marketing_copy: '🍽️ ¡Almuerzo 2x1 en Café Central! Plato + postre + bebida por solo 400 CUP. Válido lun-vie 12-15h. Muestra tu QR.',
            referral_code: 'LUNCH001',
        },
    });
    console.log('📋 Creating sample orders...');
    const order1 = await prisma.order.create({
        data: {
            business_id: business.id,
            customer_id: customer1.id,
            customer_phone: customer1.phone,
            customer_name: customer1.full_name,
            agent_id: agent.id,
            base_price: 45000,
            final_price: 45000,
            commission_amount: 6750,
            delivery_fee: 0,
            currency: client_1.Currency.CUP,
            status: client_1.OrderStatus.COMPLETED,
            delivery_type: client_1.OrderDeliveryType.PICKUP,
            payment_method: client_1.PaymentMethod.CASH,
            qr_token: (0, uuid_1.v4)(),
            magic_link_token: 'magic-token-1',
            magic_link_expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
            expires_at: new Date(Date.now() + 120 * 60 * 1000),
            reserved_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            paid_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            completed_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            items: {
                create: [{
                        item_id: cafeItem.id,
                        quantity: 1,
                        unit_price: 45000,
                        total_price: 45000,
                        currency: client_1.Currency.CUP,
                        variant_sku: 'CAFE-250-MOLIDO',
                        variant_name: 'Molido',
                    }],
            },
            events: {
                create: [
                    { business_id: business.id, to_status: client_1.OrderStatus.RESERVED, actor_id: agent.id, actor_role: client_1.Role.AGENT, device_timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
                    { business_id: business.id, from_status: client_1.OrderStatus.RESERVED, to_status: client_1.OrderStatus.AT_COUNTER, actor_id: cashier.id, actor_role: client_1.Role.CASHIER, device_timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
                    { business_id: business.id, from_status: client_1.OrderStatus.AT_COUNTER, to_status: client_1.OrderStatus.PAID, actor_id: cashier.id, actor_role: client_1.Role.CASHIER, metadata: { payment_method: 'CASH' }, device_timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
                    { business_id: business.id, from_status: client_1.OrderStatus.PAID, to_status: client_1.OrderStatus.COMPLETED, actor_id: cashier.id, actor_role: client_1.Role.CASHIER, device_timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
                ],
            },
        },
    });
    const order2 = await prisma.order.create({
        data: {
            business_id: business.id,
            customer_id: customer2.id,
            customer_phone: customer2.phone,
            customer_name: customer2.full_name,
            agent_id: agent.id,
            courier_id: courier.id,
            base_price: 120000,
            final_price: 125000,
            commission_amount: 18000,
            delivery_fee: 5000,
            currency: client_1.Currency.CUP,
            status: client_1.OrderStatus.IN_TRANSIT,
            delivery_type: client_1.OrderDeliveryType.DELIVERY,
            payment_method: client_1.PaymentMethod.COD,
            qr_token: (0, uuid_1.v4)(),
            magic_link_token: 'magic-token-2',
            magic_link_expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
            expires_at: new Date(Date.now() + 180 * 60 * 1000),
            reserved_at: new Date(Date.now() - 24 * 60 * 60 * 1000),
            paid_at: new Date(Date.now() - 2 * 60 * 60 * 1000),
            delivery_address: 'Calle 23 #456, Vedado, Plaza de la Revolución',
            delivery_lat: 23.1345,
            delivery_lng: -82.3876,
            delivery_notes: 'Entregar en portería, llamar al llegar',
            items: {
                create: [{
                        item_id: busTicketItem.id,
                        quantity: 1,
                        unit_price: 120000,
                        total_price: 120000,
                        currency: client_1.Currency.CUP,
                        passenger_data: {
                            full_name: 'Laura Clienta',
                            id_number: '95010112345',
                            phone: '+5352222222',
                            travel_date: '2026-12-15',
                            seat_preference: 'Ventana',
                        },
                    }],
            },
            events: {
                create: [
                    { business_id: business.id, to_status: client_1.OrderStatus.RESERVED, actor_id: agent.id, actor_role: client_1.Role.AGENT, device_timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000) },
                    { business_id: business.id, from_status: client_1.OrderStatus.RESERVED, to_status: client_1.OrderStatus.PAID, actor_id: cashier.id, actor_role: client_1.Role.CASHIER, metadata: { payment_method: 'COD' }, device_timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
                    { business_id: business.id, from_status: client_1.OrderStatus.PAID, to_status: client_1.OrderStatus.IN_TRANSIT, actor_id: courier.id, actor_role: client_1.Role.COURIER, metadata: { scan_type: 'PICKUP' }, device_timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000) },
                ],
            },
        },
    });
    const order3 = await prisma.order.create({
        data: {
            business_id: business.id,
            customer_phone: '+5353333333',
            customer_name: 'Roberto Cliente',
            agent_id: agent.id,
            base_price: 80000,
            final_price: 80000,
            commission_amount: 0,
            delivery_fee: 0,
            currency: client_1.Currency.CUP,
            status: client_1.OrderStatus.RESERVED,
            delivery_type: client_1.OrderDeliveryType.PICKUP,
            qr_token: (0, uuid_1.v4)(),
            magic_link_token: 'magic-token-3',
            magic_link_expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
            expires_at: new Date(Date.now() + 240 * 60 * 1000),
            items: {
                create: [{
                        item_id: lunchPromoItem.id,
                        quantity: 1,
                        unit_price: 80000,
                        total_price: 80000,
                        currency: client_1.Currency.CUP,
                    }],
            },
            events: {
                create: [
                    { business_id: business.id, to_status: client_1.OrderStatus.RESERVED, actor_id: agent.id, actor_role: client_1.Role.AGENT, device_timestamp: new Date() },
                ],
            },
        },
    });
    console.log('💬 Creating chat threads...');
    for (const order of [order1, order2, order3]) {
        await prisma.chatThread.create({
            data: {
                business_id: business.id,
                order_id: order.id,
                title: `Order ${order.id.slice(0, 8)}`,
                participants: {
                    create: [
                        ...(order.customer_id ? [{ user_id: order.customer_id, role: client_1.ChatParticipantRole.CUSTOMER }] : []),
                        ...(order.agent_id ? [{ user_id: order.agent_id, role: client_1.ChatParticipantRole.AGENT }] : []),
                        ...(await prisma.businessMember.findMany({
                            where: { business_id: business.id, role: { in: [client_1.Role.OWNER, client_1.Role.CASHIER] } },
                            select: { user_id: true },
                        })).map((m) => ({ user_id: m.user_id, role: client_1.ChatParticipantRole.BUSINESS })),
                    ],
                },
                messages: {
                    create: [
                        { sender_id: order.agent_id || agent.id, content: '¡Hola! Tu pedido está confirmado.', created_at: new Date() },
                        { sender_id: order.customer_id || customer1.id, content: 'Gracias, ¿cuándo estará listo?', created_at: new Date() },
                    ],
                },
            },
        });
    }
    await prisma.broadcastMessage.create({
        data: {
            business_id: business.id,
            sender_id: owner.id,
            title: '¡Nuevo producto disponible!',
            content: 'Acabamos de recibir café de la nueva cosecha. Pregunta por nuestro Café Premium Especial.',
            media_url: 'https://r2.nexored.app/broadcast/new-harvest.webp',
        },
    });
    console.log('⭐ Creating reputation scores...');
    await prisma.reputationScore.createMany({
        data: [
            { business_id: business.id, user_id: agent.id, role: client_1.Role.AGENT, closure_rate: 85, total_orders: 20, completed_orders: 17, expired_orders: 2, avg_response_time: 15, calculated_at: new Date() },
            { business_id: business.id, user_id: courier.id, role: client_1.Role.COURIER, closure_rate: 95, total_orders: 30, completed_orders: 28, disputed_settlements: 0, calculated_at: new Date() },
            { business_id: business.id, user_id: owner.id, role: client_1.Role.OWNER, payment_punctuality: 92, conversion_rate: 78, calculated_at: new Date() },
        ],
    });
    console.log('💰 Creating wallet transactions...');
    const agentWallet = await prisma.wallet.findFirst({
        where: { business_id: business.id, user_id: agent.id, type: client_1.WalletType.COMMISSION, currency: client_1.Currency.CUP },
    });
    if (agentWallet) {
        await prisma.walletTransaction.create({
            data: {
                wallet_id: agentWallet.id,
                business_id: business.id,
                user_id: agent.id,
                type: client_1.WalletType.COMMISSION,
                currency: client_1.Currency.CUP,
                amount: 6750,
                balance_after: 6750,
                reason: 'commission_earned',
                reference_id: order1.id,
                reference_type: 'order',
                idempotency_key: `commission_${order1.id}`,
            },
        });
        await prisma.wallet.update({
            where: { id: agentWallet.id },
            data: { held_balance: 6750 },
        });
    }
    console.log('✅ Seed completed successfully!');
    console.log(`
📊 Summary:
- Users: 6 (owner, cashier, agent, courier, 2 customers)
- Business: 1 (Café Central)
- Items: 4 (2 physical products, 1 ticket, 1 restaurant promo)
- Orders: 3 (1 completed, 1 in transit, 1 reserved)
- Wallets: 4 (2 commission, 2 cash)
- Chat threads: 3 + 1 broadcast
- Reputation scores: 3
  `);
}
main()
    .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map