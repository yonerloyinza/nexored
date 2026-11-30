import { ParcelsService } from './parcels.service';
export declare class ParcelsController {
    private parcelsService;
    constructor(parcelsService: ParcelsService);
    create(tripId: string, soldByUserId: string, dto: {
        senderName: string;
        senderPhone: string;
        receiverName: string;
        receiverPhone: string;
        deliveryStopId?: string;
        deliveryNote?: string;
        description: string;
        photoUrl?: string;
        feeAmount: number;
        isPaid?: boolean;
        clientSyncId?: string;
    }): Promise<{
        id: string;
        created_at: Date;
        description: string;
        status: string;
        photo_url: string | null;
        trip_id: string;
        sold_by_user_id: string;
        client_sync_id: string | null;
        tracking_code: string;
        sender_name: string;
        sender_phone: string;
        receiver_name: string;
        receiver_phone: string;
        delivery_stop_id: string | null;
        delivery_note: string | null;
        fee_amount: number;
        is_paid: boolean;
        delivered_at: Date | null;
    }>;
    listOnTrip(tripId: string, status?: string | string[], take?: number, cursor?: string): Promise<{
        items: ({
            trip: {
                id: string;
                origin_name: string;
                destination_name: string;
                departure_time: Date;
            };
            sold_by: {
                id: string;
                full_name: string;
            };
            delivery_stop: {
                id: string;
                stop_name: string;
            } | null;
        } & {
            id: string;
            created_at: Date;
            description: string;
            status: string;
            photo_url: string | null;
            trip_id: string;
            sold_by_user_id: string;
            client_sync_id: string | null;
            tracking_code: string;
            sender_name: string;
            sender_phone: string;
            receiver_name: string;
            receiver_phone: string;
            delivery_stop_id: string | null;
            delivery_note: string | null;
            fee_amount: number;
            is_paid: boolean;
            delivered_at: Date | null;
        })[];
        nextCursor: string | undefined;
    }>;
    track(trackingCode: string): Promise<{
        trip: {
            id: string;
            status: import("@prisma/client").$Enums.TripStatus;
            origin_name: string;
            destination_name: string;
            departure_time: Date;
        };
        delivery_stop: {
            id: string;
            stop_name: string;
        } | null;
    } & {
        id: string;
        created_at: Date;
        description: string;
        status: string;
        photo_url: string | null;
        trip_id: string;
        sold_by_user_id: string;
        client_sync_id: string | null;
        tracking_code: string;
        sender_name: string;
        sender_phone: string;
        receiver_name: string;
        receiver_phone: string;
        delivery_stop_id: string | null;
        delivery_note: string | null;
        fee_amount: number;
        is_paid: boolean;
        delivered_at: Date | null;
    }>;
    getById(parcelId: string): Promise<{
        trip: {
            id: string;
            status: import("@prisma/client").$Enums.TripStatus;
            driver_id: string;
            origin_name: string;
            destination_name: string;
            departure_time: Date;
        };
        commission_entries: {
            id: string;
            created_at: Date;
            trip_id: string;
            hierarchy_level: number;
            booking_id: string | null;
            parcel_id: string | null;
            payer_user_id: string;
            beneficiary_user_id: string;
            gross_commission: number;
            ceded_to_subagents: number;
            net_retained: number;
            settlement_status: string;
            settled_at: Date | null;
        }[];
        sold_by: {
            id: string;
            phone: string | null;
            full_name: string;
        };
        delivery_stop: {
            id: string;
            stop_name: string;
        } | null;
    } & {
        id: string;
        created_at: Date;
        description: string;
        status: string;
        photo_url: string | null;
        trip_id: string;
        sold_by_user_id: string;
        client_sync_id: string | null;
        tracking_code: string;
        sender_name: string;
        sender_phone: string;
        receiver_name: string;
        receiver_phone: string;
        delivery_stop_id: string | null;
        delivery_note: string | null;
        fee_amount: number;
        is_paid: boolean;
        delivered_at: Date | null;
    }>;
    deliver(parcelId: string, userId: string, dto?: {
        deliveredAt?: string;
    }): Promise<{
        id: string;
        created_at: Date;
        description: string;
        status: string;
        photo_url: string | null;
        trip_id: string;
        sold_by_user_id: string;
        client_sync_id: string | null;
        tracking_code: string;
        sender_name: string;
        sender_phone: string;
        receiver_name: string;
        receiver_phone: string;
        delivery_stop_id: string | null;
        delivery_note: string | null;
        fee_amount: number;
        is_paid: boolean;
        delivered_at: Date | null;
    }>;
    markPaid(parcelId: string, userId: string): Promise<{
        id: string;
        created_at: Date;
        description: string;
        status: string;
        photo_url: string | null;
        trip_id: string;
        sold_by_user_id: string;
        client_sync_id: string | null;
        tracking_code: string;
        sender_name: string;
        sender_phone: string;
        receiver_name: string;
        receiver_phone: string;
        delivery_stop_id: string | null;
        delivery_note: string | null;
        fee_amount: number;
        is_paid: boolean;
        delivered_at: Date | null;
    }>;
    transfer(parcelId: string, userId: string, dto: {
        rescueTripId: string;
    }): Promise<{
        id: string;
        created_at: Date;
        description: string;
        status: string;
        photo_url: string | null;
        trip_id: string;
        sold_by_user_id: string;
        client_sync_id: string | null;
        tracking_code: string;
        sender_name: string;
        sender_phone: string;
        receiver_name: string;
        receiver_phone: string;
        delivery_stop_id: string | null;
        delivery_note: string | null;
        fee_amount: number;
        is_paid: boolean;
        delivered_at: Date | null;
    }>;
}
