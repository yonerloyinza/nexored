import { PrismaService } from '../prisma/prisma.service';
export declare class ReviewsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(tripId: string, reviewerId: string, dto: {
        bookingId?: string;
        targetType: 'DRIVER' | 'VEHICLE' | 'AGENT' | 'PASSENGER';
        targetId: string;
        rating: number;
        tags?: string[];
        comment?: string;
    }): Promise<{
        id: string;
        created_at: Date;
        trip_id: string;
        booking_id: string | null;
        reviewer_id: string;
        target_type: import("@prisma/client").$Enums.ReviewTargetType;
        target_id: string;
        rating: number;
        tags: string[];
        comment: string | null;
    }>;
    getTripReviews(tripId: string, filters?: {
        targetType?: string;
        targetId?: string;
    }): Promise<({
        reviewer: {
            id: string;
            full_name: string;
            avatar_url: string | null;
        };
    } & {
        id: string;
        created_at: Date;
        trip_id: string;
        booking_id: string | null;
        reviewer_id: string;
        target_type: import("@prisma/client").$Enums.ReviewTargetType;
        target_id: string;
        rating: number;
        tags: string[];
        comment: string | null;
    })[]>;
    getUserRating(userId: string): Promise<{
        userId: string;
        avgRating: number;
        totalReviews: number;
        tags: {
            tag: string;
            count: number;
        }[];
    }>;
    private updateTargetRating;
}
