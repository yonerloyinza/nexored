import { PrismaService } from '../prisma/prisma.service';
import { CommissionType } from '@prisma/client';
export declare class AgentsService {
    private prisma;
    constructor(prisma: PrismaService);
    createLink(driverId: string, dto: {
        parentUserId: string;
        agentId: string;
        hierarchyLevel: number;
        defaultCommType: CommissionType;
        defaultCommValue: number;
        defaultParcelCommValue?: number;
    }): Promise<{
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
        is_active: boolean;
        created_at: Date;
        agent_id: string;
        driver_id: string;
        parent_user_id: string;
        hierarchy_level: number;
        default_comm_type: import("@prisma/client").$Enums.CommissionType;
        default_comm_value: number;
        default_parcel_comm_value: number;
    }>;
    getLinks(driverId: string, filters?: {
        agentId?: string;
        isActive?: boolean;
    }): Promise<({
        agent: {
            id: string;
            phone: string | null;
            full_name: string;
            avg_rating: number;
            total_reviews: number;
        };
        parent: {
            id: string;
            full_name: string;
        };
    } & {
        id: string;
        is_active: boolean;
        created_at: Date;
        agent_id: string;
        driver_id: string;
        parent_user_id: string;
        hierarchy_level: number;
        default_comm_type: import("@prisma/client").$Enums.CommissionType;
        default_comm_value: number;
        default_parcel_comm_value: number;
    })[]>;
    getAgentLinks(agentId: string): Promise<({
        driver: {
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
        is_active: boolean;
        created_at: Date;
        agent_id: string;
        driver_id: string;
        parent_user_id: string;
        hierarchy_level: number;
        default_comm_type: import("@prisma/client").$Enums.CommissionType;
        default_comm_value: number;
        default_parcel_comm_value: number;
    })[]>;
    updateLink(linkId: string, driverId: string, data: Partial<{
        hierarchyLevel: number;
        defaultCommType: CommissionType;
        defaultCommValue: number;
        defaultParcelCommValue: number;
        isActive: boolean;
    }>): Promise<{
        agent: {
            id: string;
            phone: string | null;
            full_name: string;
        };
        parent: {
            id: string;
            full_name: string;
        };
    } & {
        id: string;
        is_active: boolean;
        created_at: Date;
        agent_id: string;
        driver_id: string;
        parent_user_id: string;
        hierarchy_level: number;
        default_comm_type: import("@prisma/client").$Enums.CommissionType;
        default_comm_value: number;
        default_parcel_comm_value: number;
    }>;
    deactivateLink(linkId: string, driverId: string): Promise<{
        id: string;
        is_active: boolean;
        created_at: Date;
        agent_id: string;
        driver_id: string;
        parent_user_id: string;
        hierarchy_level: number;
        default_comm_type: import("@prisma/client").$Enums.CommissionType;
        default_comm_value: number;
        default_parcel_comm_value: number;
    }>;
    linkAgentToTrip(tripId: string, driverId: string, dto: {
        agentId: string;
        parentUserId: string;
        hierarchyLevel: number;
        commType: CommissionType;
        commValue: number;
        parcelCommValue?: number;
    }): Promise<{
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
    }>;
    getTripAgents(tripId: string): Promise<({
        agent: {
            id: string;
            phone: string | null;
            full_name: string;
            avg_rating: number;
            total_reviews: number;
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
    updateTripAgentPermission(permissionId: string, driverId: string, data: Partial<{
        hierarchyLevel: number;
        commType: CommissionType;
        commValue: number;
        parcelCommValue: number;
    }>): Promise<{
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
    }>;
    removeTripAgent(permissionId: string, driverId: string): Promise<{
        message: string;
    }>;
    getAgentTrips(agentId: string, filters?: {
        status?: string[];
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
            agent_permissions: {
                hierarchy_level: number;
                comm_type: import("@prisma/client").$Enums.CommissionType;
                comm_value: number;
                parcel_comm_value: number;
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
    getSubordinates(tripId: string, userId: string): Promise<string[]>;
    getSubordinateTree(tripId: string, userId: string): Promise<{
        agentId: string;
        level: number;
    }[]>;
}
