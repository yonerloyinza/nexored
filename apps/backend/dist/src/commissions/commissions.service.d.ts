import { PrismaService } from '../prisma/prisma.service';
export declare class CommissionsService {
    private prisma;
    constructor(prisma: PrismaService);
    calculateCommissions(bookingId: string): Promise<void>;
    private buildHierarchy;
    getAgentCommissions(agentId: string, filters?: {
        tripId?: string;
        status?: string;
        take?: number;
    }): Promise<({
        trip: {
            id: string;
            origin_name: string;
            destination_name: string;
            departure_time: Date;
        };
        booking: {
            id: string;
            ticket_code: string;
            passenger_name: string;
        } | null;
        parcel: {
            id: string;
            description: string;
            tracking_code: string;
        } | null;
    } & {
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
    })[]>;
    getTripCommissions(tripId: string): Promise<({
        booking: {
            id: string;
            ticket_code: string;
            passenger_name: string;
            agreed_price: number;
        } | null;
        parcel: {
            id: string;
            description: string;
            tracking_code: string;
            fee_amount: number;
        } | null;
        payer: {
            id: string;
            full_name: string;
        };
        beneficiary: {
            id: string;
            full_name: string;
        };
    } & {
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
    })[]>;
    getCommissionSummary(agentId: string): Promise<{
        pending: {
            amount: number;
            count: number;
        };
        settled: {
            amount: number;
            count: number;
        };
        total: number;
    }>;
    settleCommissions(tripId: string): Promise<{
        message: string;
    }>;
}
