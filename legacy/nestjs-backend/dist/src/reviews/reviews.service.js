"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ReviewsService = class ReviewsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(tripId, reviewerId, dto) {
        const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        if (trip.status !== 'FINISHED') {
            throw new common_1.ConflictException('Reviews only allowed after trip is finished');
        }
        if (dto.targetType === 'DRIVER' || dto.targetType === 'VEHICLE') {
            const booking = await this.prisma.booking.findFirst({
                where: { trip_id: tripId, passenger_user_id: reviewerId, status: 'BOARDED' },
            });
            if (!booking) {
                if (reviewerId !== trip.driver_id) {
                    throw new common_1.ForbiddenException('You did not board this trip');
                }
            }
        }
        if (dto.targetType === 'AGENT') {
            const permission = await this.prisma.tripAgentPermission.findFirst({
                where: { trip_id: tripId, agent_id: reviewerId },
            });
            if (!permission) {
                throw new common_1.ForbiddenException('You are not an agent on this trip');
            }
        }
        const existing = await this.prisma.tripReview.findUnique({
            where: {
                trip_id_reviewer_id_target_type_target_id: {
                    trip_id: tripId,
                    reviewer_id: reviewerId,
                    target_type: dto.targetType,
                    target_id: dto.targetId,
                },
            },
        });
        if (existing)
            throw new common_1.ConflictException('You already reviewed this target');
        const review = await this.prisma.tripReview.create({
            data: {
                trip_id: tripId,
                booking_id: dto.bookingId,
                reviewer_id: reviewerId,
                target_type: dto.targetType,
                target_id: dto.targetId,
                rating: dto.rating,
                tags: dto.tags || [],
                comment: dto.comment,
            },
        });
        await this.updateTargetRating(dto.targetType, dto.targetId);
        return review;
    }
    async getTripReviews(tripId, filters) {
        const where = { trip_id: tripId };
        if (filters?.targetType)
            where.target_type = filters.targetType;
        if (filters?.targetId)
            where.target_id = filters.targetId;
        return this.prisma.tripReview.findMany({
            where,
            include: {
                reviewer: { select: { id: true, full_name: true, avatar_url: true } },
            },
            orderBy: { created_at: 'desc' },
        });
    }
    async getUserRating(userId) {
        const reviews = await this.prisma.tripReview.findMany({
            where: { target_id: userId },
            select: { rating: true, tags: true },
        });
        if (reviews.length === 0) {
            return { userId, avgRating: 5.0, totalReviews: 0, tags: [] };
        }
        const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        const allTags = reviews.flatMap((r) => r.tags);
        const tagCounts = allTags.reduce((acc, tag) => {
            acc[tag] = (acc[tag] || 0) + 1;
            return acc;
        }, {});
        return {
            userId,
            avgRating: Math.round(avgRating * 10) / 10,
            totalReviews: reviews.length,
            tags: Object.entries(tagCounts).map(([tag, count]) => ({ tag, count })),
        };
    }
    async updateTargetRating(targetType, targetId) {
        const reviews = await this.prisma.tripReview.findMany({
            where: { target_type: targetType, target_id: targetId },
            select: { rating: true },
        });
        if (reviews.length === 0)
            return;
        const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        if (targetType === 'DRIVER' || targetType === 'AGENT') {
            await this.prisma.user.update({
                where: { id: targetId },
                data: { avg_rating: Math.round(avgRating * 10) / 10, total_reviews: reviews.length },
            });
        }
        else if (targetType === 'VEHICLE') {
            await this.prisma.vehicle.update({
                where: { id: targetId },
                data: { avg_rating: Math.round(avgRating * 10) / 10, total_reviews: reviews.length },
            });
        }
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map