import { PdfService } from '../pdf/pdf.service';
import { OrdersService } from './orders.service';
import { OrderStateMachine } from './order-state-machine.service';
import { OrderStatus, OrderDeliveryType, PaymentMethod, Role } from '@prisma/client';
export declare class OrdersController {
    private ordersService;
    private stateMachine;
    private pdfService;
    constructor(ordersService: OrdersService, stateMachine: OrderStateMachine, pdfService: PdfService);
    create(businessId: string, user: any, role: Role, idempotencyKey: string, dto: {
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
    }): Promise<{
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
    list(businessId: string, userId: string, role: Role, status?: OrderStatus | OrderStatus[], take?: number, cursor?: string): Promise<{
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
                    details: import("@prisma/client/runtime/library").JsonValue;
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
                passenger_data: import("@prisma/client/runtime/library").JsonValue | null;
            })[];
            events: {
                id: string;
                created_at: Date;
                business_id: string;
                metadata: import("@prisma/client/runtime/library").JsonValue | null;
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
    getById(businessId: string, orderId: string): Promise<{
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
                details: import("@prisma/client/runtime/library").JsonValue;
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
            passenger_data: import("@prisma/client/runtime/library").JsonValue | null;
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
            metadata: import("@prisma/client/runtime/library").JsonValue | null;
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
    getEvents(businessId: string, orderId: string): Promise<{
        id: string;
        created_at: Date;
        business_id: string;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        order_id: string;
        from_status: import("@prisma/client").$Enums.OrderStatus | null;
        to_status: import("@prisma/client").$Enums.OrderStatus;
        actor_id: string;
        actor_role: import("@prisma/client").$Enums.Role;
        note: string | null;
        device_timestamp: Date;
    }[]>;
    scan(businessId: string, orderId: string, userId: string, role: Role, idempotencyKey: string, dto: {
        qrToken: string;
        location?: {
            lat: number;
            lng: number;
        };
    }): Promise<{
        order: any;
        event: any;
    }>;
    deliver(businessId: string, orderId: string, userId: string, role: Role, idempotencyKey: string, dto: {
        qrToken?: string;
        pin?: string;
        collectedAmount?: number;
        location?: {
            lat: number;
            lng: number;
        };
    }): Promise<{
        order: any;
        event: any;
    }>;
    pay(businessId: string, orderId: string, userId: string, role: Role, idempotencyKey: string, dto: {
        paymentMethod: PaymentMethod;
        amountReceived: number;
    }): Promise<{
        order: any;
        event: any;
    }>;
    cancel(businessId: string, orderId: string, userId: string, role: Role, idempotencyKey: string, dto: {
        reason: string;
    }): Promise<{
        order: any;
        event: any;
    }>;
    generateTicketPdf(businessId: string, orderId: string): Promise<{
        pdfUrl: string;
    }>;
}
