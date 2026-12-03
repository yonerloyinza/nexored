import { TransfersService } from './transfers.service';
export declare class TransfersController {
    private transfersService;
    constructor(transfersService: TransfersService);
    transferTrip(driverId: string, tripId: string, dto: {
        rescueTripId: string;
        reason: string;
    }): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        status: import("@prisma/client").$Enums.TripStatus;
        base_price: number;
        currency: import("@prisma/client").$Enums.Currency;
        driver_id: string;
        total_capacity: number;
        assistant_id: string | null;
        vehicle_id: string;
        origin_name: string;
        destination_name: string;
        departure_time: Date;
        estimated_arrival: Date | null;
        ble_session_key: string;
        transferred_to_trip_id: string | null;
        current_lat: number | null;
        current_lng: number | null;
        last_gps_at: Date | null;
    } | null>;
    transferBooking(userId: string, bookingId: string, dto: {
        rescueTripId: string;
        reason: string;
    }): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        status: import("@prisma/client").$Enums.BookingStatus;
        trip_id: string;
        ticket_code: string;
        passenger_user_id: string | null;
        sold_by_user_id: string;
        passenger_name: string;
        passenger_phone: string;
        has_app_installed: boolean;
        boarding_stop_id: string | null;
        alighting_stop_id: string | null;
        exact_dropoff_note: string | null;
        agreed_price: number;
        amount_collected: number;
        collected_by_user_id: string | null;
        boarded_at: Date | null;
        boarded_lat: number | null;
        boarded_lng: number | null;
        alighted_at: Date | null;
        client_sync_id: string | null;
    }>;
}
