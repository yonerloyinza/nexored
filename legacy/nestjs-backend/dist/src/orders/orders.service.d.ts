import { PrismaService } from '../prisma/prisma.service';
import { Prisma, OrderStatus, OrderDeliveryType, Role } from '@prisma/client';
import { OrderStateMachine } from './order-state-machine.service';
interface CreateOrderDto {
    items: {
        itemId: string;
        quantity: number;
        variantSku?: string;
    }[];
    deliveryType: OrderDeliveryType;
    customerPhone: string;
    customerName?: string;
    deliveryAddress?: string;
    deliveryLat?: number;
    deliveryLng?: number;
    notes?: string;
    referralCode?: string;
}
export declare class OrdersService {
    private prisma;
    private stateMachine;
    constructor(prisma: PrismaService, stateMachine: OrderStateMachine);
    create(businessId: string, actor: {
        id: string;
        role: Role;
    } | null, dto: CreateOrderDto): Promise<{
        orderId: string;
        qrToken: string;
        magicLinkToken: string;
        magicLinkUrl: string;
        expiresAt: Date;
        pricing: {
            basePrice: number;
            commissionAmount: number;
            deliveryFee: number;
            finalPrice: number;
            currency: import("@prisma/client").$Enums.Currency;
        };
        status: import("@prisma/client").$Enums.OrderStatus;
    }>;
    findById(businessId: string, orderId: string): Promise<{
        items: ({
            item: {
                id: string;
                is_active: boolean;
                created_at: Date;
                updated_at: Date;
                name: string;
                description: string | null;
                business_id: string;
                type: import("@prisma/client").$Enums.ItemType;
                base_price: number;
                currency: import("@prisma/client").$Enums.Currency;
                stock_quantity: number;
                reserved_quantity: number;
                ttl_minutes: number | null;
                visibility: import("@prisma/client").$Enums.ItemVisibility;
                requires_approval: boolean;
                sort_order: number;
                details: Prisma.JsonValue;
                marketing_images: string[];
                marketing_pdf_url: string | null;
                marketing_copy: string | null;
                referral_code: string;
            };
        } & {
            id: string;
            created_at: Date;
            currency: import("@prisma/client").$Enums.Currency;
            item_id: string;
            order_id: string;
            quantity: number;
            unit_price: number;
            total_price: number;
            variant_sku: string | null;
            variant_name: string | null;
            passenger_data: Prisma.JsonValue | null;
        })[];
        customer: {
            id: string;
            phone: string | null;
            full_name: string;
        } | null;
        agent: {
            id: string;
            full_name: string;
        } | null;
        courier: {
            id: string;
            full_name: string;
        } | null;
        cashier: {
            id: string;
            full_name: string;
        } | null;
        events: {
            id: string;
            created_at: Date;
            business_id: string;
            metadata: Prisma.JsonValue | null;
            order_id: string;
            from_status: import("@prisma/client").$Enums.OrderStatus | null;
            to_status: import("@prisma/client").$Enums.OrderStatus;
            actor_id: string;
            actor_role: import("@prisma/client").$Enums.Role;
            note: string | null;
            device_timestamp: Date;
        }[];
        chat_thread: {
            id: string;
            created_at: Date;
            updated_at: Date;
            business_id: string | null;
            order_id: string | null;
            title: string | null;
        } | null;
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        expires_at: Date;
        base_price: number;
        currency: import("@prisma/client").$Enums.Currency;
        customer_id: string | null;
        customer_phone: string;
        customer_name: string | null;
        agent_id: string | null;
        courier_id: string | null;
        cashier_id: string | null;
        final_price: number;
        commission_amount: number;
        delivery_fee: number;
        delivery_type: import("@prisma/client").$Enums.OrderDeliveryType;
        payment_method: import("@prisma/client").$Enums.PaymentMethod | null;
        qr_token: string;
        magic_link_token: string;
        magic_link_expires: Date;
        reserved_at: Date;
        paid_at: Date | null;
        completed_at: Date | null;
        cancelled_at: Date | null;
        delivery_address: string | null;
        delivery_lat: number | null;
        delivery_lng: number | null;
        delivery_notes: string | null;
    }>;
    findMany(businessId: string, filters: {
        status?: OrderStatus[];
        role?: Role;
        userId?: string;
        take?: number;
        cursor?: string;
    }): Promise<{
        items: ({
            items: ({
                item: {
                    id: string;
                    is_active: boolean;
                    created_at: Date;
                    updated_at: Date;
                    name: string;
                    description: string | null;
                    business_id: string;
                    type: import("@prisma/client").$Enums.ItemType;
                    base_price: number;
                    currency: import("@prisma/client").$Enums.Currency;
                    stock_quantity: number;
                    reserved_quantity: number;
                    ttl_minutes: number | null;
                    visibility: import("@prisma/client").$Enums.ItemVisibility;
                    requires_approval: boolean;
                    sort_order: number;
                    details: Prisma.JsonValue;
                    marketing_images: string[];
                    marketing_pdf_url: string | null;
                    marketing_copy: string | null;
                    referral_code: string;
                };
            } & {
                id: string;
                created_at: Date;
                currency: import("@prisma/client").$Enums.Currency;
                item_id: string;
                order_id: string;
                quantity: number;
                unit_price: number;
                total_price: number;
                variant_sku: string | null;
                variant_name: string | null;
                passenger_data: Prisma.JsonValue | null;
            })[];
            events: {
                id: string;
                created_at: Date;
                business_id: string;
                metadata: Prisma.JsonValue | null;
                order_id: string;
                from_status: import("@prisma/client").$Enums.OrderStatus | null;
                to_status: import("@prisma/client").$Enums.OrderStatus;
                actor_id: string;
                actor_role: import("@prisma/client").$Enums.Role;
                note: string | null;
                device_timestamp: Date;
            }[];
        } & {
            id: string;
            created_at: Date;
            updated_at: Date;
            business_id: string;
            status: import("@prisma/client").$Enums.OrderStatus;
            expires_at: Date;
            base_price: number;
            currency: import("@prisma/client").$Enums.Currency;
            customer_id: string | null;
            customer_phone: string;
            customer_name: string | null;
            agent_id: string | null;
            courier_id: string | null;
            cashier_id: string | null;
            final_price: number;
            commission_amount: number;
            delivery_fee: number;
            delivery_type: import("@prisma/client").$Enums.OrderDeliveryType;
            payment_method: import("@prisma/client").$Enums.PaymentMethod | null;
            qr_token: string;
            magic_link_token: string;
            magic_link_expires: Date;
            reserved_at: Date;
            paid_at: Date | null;
            completed_at: Date | null;
            cancelled_at: Date | null;
            delivery_address: string | null;
            delivery_lat: number | null;
            delivery_lng: number | null;
            delivery_notes: string | null;
        })[];
        nextCursor: string | undefined;
    }>;
    getPublicTicket(qrToken: string): Promise<{
        order: {
            id: string;
            status: import("@prisma/client").$Enums.OrderStatus;
            delivery_type: import("@prisma/client").$Enums.OrderDeliveryType;
            customer_name: string | null;
            customer_phone: string;
            items: {
                name: string;
                quantity: number;
                unit_price: number;
                total_price: number;
                currency: import("@prisma/client").$Enums.Currency;
            }[];
            final_price: number;
            currency: import("@prisma/client").$Enums.Currency;
            expires_at: Date;
            created_at: Date;
            delivery_address: string | null;
            delivery_notes: string | null;
        };
        business: {
            id: string;
            phone: string | null;
            name: string;
            logo_url: string | null;
            address: string | null;
        };
        qrToken: string;
        trackingUrl: string;
    }>;
    getEvents(businessId: string, orderId: string): Promise<{
        id: string;
        created_at: Date;
        business_id: string;
        metadata: Prisma.JsonValue | null;
        order_id: string;
        from_status: import("@prisma/client").$Enums.OrderStatus | null;
        to_status: import("@prisma/client").$Enums.OrderStatus;
        actor_id: string;
        actor_role: import("@prisma/client").$Enums.Role;
        note: string | null;
        device_timestamp: Date;
    }[]>;
    private generateMagicLinkToken;
    verifyMagicLinkToken(token: string): {
        orderId: string;
        businessId: string;
    } | null;
}
export {};
