import { BookingsService } from './bookings.service';
import { BookingStatus } from '@prisma/client';
export declare class BookingsController {
    private bookingsService;
    constructor(bookingsService: BookingsService);
    create(tripId: string, soldByUserId: string, dto: {
        passengerName: string;
        passengerPhone: string;
        passengerUserId?: string;
        boardingStopId?: string;
        alightingStopId?: string;
        exactDropoffNote?: string;
        agreedPrice: number;
        hasAppInstalled?: boolean;
    }): Promise<{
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
        boarding_stop: {
            id: string;
            stop_name: string;
        } | null;
        alighting_stop: {
            id: string;
            stop_name: string;
        } | null;
    } & {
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
    list(tripId: string, status?: BookingStatus | BookingStatus[], take?: number, cursor?: string): Promise<{
        items: ({
            trip: {
                id: string;
                status: import("@prisma/client").$Enums.TripStatus;
                origin_name: string;
                destination_name: string;
                departure_time: Date;
            };
            sold_by: {
                id: string;
                full_name: string;
            };
            boarding_stop: {
                id: string;
                stop_name: string;
            } | null;
            alighting_stop: {
                id: string;
                stop_name: string;
            } | null;
        } & {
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
        })[];
        nextCursor: string | undefined;
    }>;
    getCapacity(tripId: string): Promise<{
        total: number;
        reserved: number;
        boarded: number;
        noShow: number;
        cancelled: number;
        available: number;
        occupancyPercent: number;
    }>;
    board(bookingId: string, collectorId: string, dto: {
        collectedAmount: number;
        lat?: number;
        lng?: number;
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
    alight(bookingId: string): Promise<{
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
    markNoShow(bookingId: string): Promise<{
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
    cancel(bookingId: string, userId: string): Promise<{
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
export declare class BookingsLookupController {
    private bookingsService;
    constructor(bookingsService: BookingsService);
    getByTicketCode(ticketCode: string): Promise<{
        trip: {
            id: string;
            status: import("@prisma/client").$Enums.TripStatus;
            driver_id: string;
            origin_name: string;
            destination_name: string;
            departure_time: Date;
        };
        sold_by: {
            id: string;
            full_name: string;
        };
        boarding_stop: {
            id: string;
            stop_name: string;
        } | null;
        alighting_stop: {
            id: string;
            stop_name: string;
        } | null;
    } & {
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
    getById(bookingId: string): Promise<{
        trip: {
            id: string;
            status: import("@prisma/client").$Enums.TripStatus;
            driver_id: string;
            origin_name: string;
            destination_name: string;
            departure_time: Date;
        };
        passenger: {
            id: string;
            phone: string | null;
            full_name: string;
        } | null;
        sold_by: {
            id: string;
            phone: string | null;
            full_name: string;
        };
        boarding_stop: {
            id: string;
            stop_name: string;
        } | null;
        alighting_stop: {
            id: string;
            stop_name: string;
        } | null;
    } & {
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
