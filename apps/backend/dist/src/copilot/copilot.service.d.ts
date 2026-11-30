import { PrismaService } from '../prisma/prisma.service';
export declare class CopilotService {
    private prisma;
    constructor(prisma: PrismaService);
    linkAssistant(tripId: string, driverId: string, assistantId: string): Promise<{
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
    unlinkAssistant(tripId: string, driverId: string): Promise<{
        message: string;
    }>;
    getAssistantPermissions(tripId: string, assistantId: string): Promise<{
        tripId: string;
        assistantId: string;
        permissions: string[];
        restrictions: string[];
    }>;
    checkKeyboardLock(tripId: string, speed: number): Promise<{
        tripId: string;
        speed: number;
        keyboardLocked: boolean;
        allowedActions: string[];
    }>;
}
