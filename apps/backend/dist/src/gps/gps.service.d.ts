import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
export declare class GpsService {
    private prisma;
    private configService;
    private redis;
    constructor(prisma: PrismaService, configService: ConfigService);
    updateLocation(tripId: string, driverId: string, lat: number, lng: number, speed?: number): Promise<{
        success: boolean;
        tripId: string;
        lat: number;
        lng: number;
    }>;
    getLocation(tripId: string): Promise<{
        tripId: string;
        lat: number;
        lng: number | null;
        speed: number;
        updatedAt: string | undefined;
        source: string;
    }>;
    getNearbyTrips(lat: number, lng: number, radiusKm?: number): Promise<{
        vehicle: {
            plate_number: string;
            model_name: string;
        };
        id: string;
        driver_id: string;
        origin_name: string;
        destination_name: string;
        current_lat: number | null;
        current_lng: number | null;
        last_gps_at: Date | null;
    }[]>;
    cleanupTripLocation(tripId: string): Promise<{
        success: boolean;
    }>;
}
