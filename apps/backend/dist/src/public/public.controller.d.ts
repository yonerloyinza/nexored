import { OrdersService } from '../orders/orders.service';
export declare class PublicController {
    private ordersService;
    constructor(ordersService: OrdersService);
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
}
