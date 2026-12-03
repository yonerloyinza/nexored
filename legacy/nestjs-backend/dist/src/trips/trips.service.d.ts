import { PrismaService } from '../prisma/prisma.service';
import { TripStatus, Currency, CommissionType } from '@prisma/client';
export declare class TripsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(driverId: string, dto: {
        vehicleId: string;
        originName: string;
        destinationName: string;
        departureTime: string;
        estimatedArrival?: string;
        totalCapacity?: number;
        basePrice: number;
        currency?: Currency;
        assistantId?: string;
        stops?: {
            stopOrder: number;
            stopName: string;
            lat?: number;
            lng?: number;
            segmentPrice?: number;
            estimatedArrival?: string;
            isTerminalBreak?: boolean;
        }[];
        agentPermissions?: {
            agentId: string;
            parentUserId: string;
            hierarchyLevel: number;
            commType: CommissionType;
            commValue: number;
            parcelCommValue?: number;
        }[];
    }): Promise<({
        vehicle: {
            id: string;
            avg_rating: number;
            total_reviews: number;
            created_at: Date;
            updated_at: Date;
            driver_id: string;
            plate_number: string;
            model_name: string;
            total_capacity: number;
            has_ac: boolean;
            photo_url: string | null;
        };
        stops: {
            id: string;
            estimated_arrival: Date | null;
            trip_id: string;
            stop_order: number;
            stop_name: string;
            lat: number | null;
            lng: number | null;
            segment_price: number | null;
            actual_arrival: Date | null;
            actual_departure: Date | null;
            is_terminal_break: boolean;
        }[];
        agent_permissions: ({
            agent: {
                id: string;
                full_name: string;
            };
        } & {
            id: string;
            created_at: Date;
            agent_id: string;
            trip_id: string;
            parent_user_id: string;
            hierarchy_level: number;
            comm_type: import("@prisma/client").$Enums.CommissionType;
            comm_value: number;
            parcel_comm_value: number;
        })[];
    } & {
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
    }) | null>;
    findById(tripId: string, driverId?: string): Promise<{
        vehicle: {
            id: string;
            avg_rating: number;
            total_reviews: number;
            created_at: Date;
            updated_at: Date;
            driver_id: string;
            plate_number: string;
            model_name: string;
            total_capacity: number;
            has_ac: boolean;
            photo_url: string | null;
        };
        events: {
            id: string;
            created_at: Date;
            description: string | null;
            event_type: string;
            trip_id: string;
            lat: number | null;
            lng: number | null;
            reported_by: string;
        }[];
        driver: {
            id: string;
            phone: string | null;
            full_name: string;
            avg_rating: number;
        };
        assistant: {
            id: string;
            phone: string | null;
            full_name: string;
        } | null;
        stops: {
            id: string;
            estimated_arrival: Date | null;
            trip_id: string;
            stop_order: number;
            stop_name: string;
            lat: number | null;
            lng: number | null;
            segment_price: number | null;
            actual_arrival: Date | null;
            actual_departure: Date | null;
            is_terminal_break: boolean;
        }[];
        agent_permissions: ({
            agent: {
                id: string;
                full_name: string;
            };
            parent: {
                id: string;
                full_name: string;
            };
        } & {
            id: string;
            created_at: Date;
            agent_id: string;
            trip_id: string;
            parent_user_id: string;
            hierarchy_level: number;
            comm_type: import("@prisma/client").$Enums.CommissionType;
            comm_value: number;
            parcel_comm_value: number;
        })[];
    } & {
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
    }>;
    findMany(filters: {
        driverId?: string;
        agentId?: string;
        status?: TripStatus[];
        fromDate?: Date;
        toDate?: Date;
        take?: number;
        cursor?: string;
    }): Promise<{
        items: ({
            vehicle: {
                id: string;
                plate_number: string;
                model_name: string;
            };
            _count: {
                bookings: number;
                parcels: number;
            };
            driver: {
                id: string;
                full_name: string;
                avg_rating: number;
            };
            stops: {
                id: string;
                estimated_arrival: Date | null;
                trip_id: string;
                stop_order: number;
                stop_name: string;
                lat: number | null;
                lng: number | null;
                segment_price: number | null;
                actual_arrival: Date | null;
                actual_departure: Date | null;
                is_terminal_break: boolean;
            }[];
        } & {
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
        })[];
        nextCursor: string | undefined;
    }>;
    startTrip(tripId: string, driverId: string): Promise<{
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
    }>;
    finishTrip(tripId: string, driverId: string): Promise<{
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
    }>;
    reportBreakdown(tripId: string, driverId: string, description: string, lat?: number, lng?: number): Promise<{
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
    }>;
    transferTrip(tripId: string, driverId: string, rescueTripId: string, reason: string): Promise<{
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
    updateGps(tripId: string, driverId: string, lat: number, lng: number): Promise<{
        success: boolean;
    }>;
    getCapacity(tripId: string): Promise<{
        total: number;
        reserved: number;
        boarded: number;
        noShow: number;
        available: number;
        occupancyPercent: number;
    }>;
    addStop(tripId: string, driverId: string, stop: {
        stopOrder: number;
        stopName: string;
        lat?: number;
        lng?: number;
        segmentPrice?: number;
        estimatedArrival?: string;
        isTerminalBreak?: boolean;
    }): Promise<{
        id: string;
        estimated_arrival: Date | null;
        trip_id: string;
        stop_order: number;
        stop_name: string;
        lat: number | null;
        lng: number | null;
        segment_price: number | null;
        actual_arrival: Date | null;
        actual_departure: Date | null;
        is_terminal_break: boolean;
    }>;
    updateStop(tripId: string, stopId: string, driverId: string, data: Partial<{
        stopName: string;
        lat: number;
        lng: number;
        segmentPrice: number;
        estimatedArrival: string;
        isTerminalBreak: boolean;
    }>): Promise<{
        id: string;
        estimated_arrival: Date | null;
        trip_id: string;
        stop_order: number;
        stop_name: string;
        lat: number | null;
        lng: number | null;
        segment_price: number | null;
        actual_arrival: Date | null;
        actual_departure: Date | null;
        is_terminal_break: boolean;
    }>;
    removeStop(tripId: string, stopId: string, driverId: string): Promise<{
        message: string;
    }>;
    linkAgent(tripId: string, driverId: string, data: {
        agentId: string;
        parentUserId: string;
        hierarchyLevel: number;
        commType: CommissionType;
        commValue: number;
        parcelCommValue?: number;
    }): Promise<{
        id: string;
        created_at: Date;
        agent_id: string;
        trip_id: string;
        parent_user_id: string;
        hierarchy_level: number;
        comm_type: import("@prisma/client").$Enums.CommissionType;
        comm_value: number;
        parcel_comm_value: number;
    }>;
    unlinkAgent(tripId: string, driverId: string, agentId: string): Promise<{
        message: string;
    }>;
    getTripAgents(tripId: string): Promise<({
        agent: {
            id: string;
            phone: string | null;
            full_name: string;
            avg_rating: number;
        };
        parent: {
            id: string;
            full_name: string;
        };
    } & {
        id: string;
        created_at: Date;
        agent_id: string;
        trip_id: string;
        parent_user_id: string;
        hierarchy_level: number;
        comm_type: import("@prisma/client").$Enums.CommissionType;
        comm_value: number;
        parcel_comm_value: number;
    })[]>;
    createVehicle(driverId: string, data: {
        plateNumber: string;
        modelName: string;
        totalCapacity: number;
        hasAc?: boolean;
        photoUrl?: string;
    }): Promise<{
        id: string;
        avg_rating: number;
        total_reviews: number;
        created_at: Date;
        updated_at: Date;
        driver_id: string;
        plate_number: string;
        model_name: string;
        total_capacity: number;
        has_ac: boolean;
        photo_url: string | null;
    }>;
    getVehicles(driverId: string): Promise<{
        id: string;
        avg_rating: number;
        total_reviews: number;
        created_at: Date;
        updated_at: Date;
        driver_id: string;
        plate_number: string;
        model_name: string;
        total_capacity: number;
        has_ac: boolean;
        photo_url: string | null;
    }[]>;
    updateVehicle(vehicleId: string, driverId: string, data: Partial<{
        plateNumber: string;
        modelName: string;
        totalCapacity: number;
        hasAc: boolean;
        photoUrl: string;
    }>): Promise<{
        id: string;
        avg_rating: number;
        total_reviews: number;
        created_at: Date;
        updated_at: Date;
        driver_id: string;
        plate_number: string;
        model_name: string;
        total_capacity: number;
        has_ac: boolean;
        photo_url: string | null;
    }>;
}
