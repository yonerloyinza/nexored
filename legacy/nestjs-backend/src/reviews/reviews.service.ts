import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // CREATE REVIEW (Verified Boarding Only)
  // ============================================

  async create(tripId: string, reviewerId: string, dto: {
    bookingId?: string;
    targetType: 'DRIVER' | 'VEHICLE' | 'AGENT' | 'PASSENGER';
    targetId: string;
    rating: number;
    tags?: string[];
    comment?: string;
  }) {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) throw new NotFoundException('Trip not found');

    // Verify trip is finished
    if (trip.status !== 'FINISHED') {
      throw new ConflictException('Reviews only allowed after trip is finished');
    }

    // Verify reviewer boarded this trip (for passengers)
    if (dto.targetType === 'DRIVER' || dto.targetType === 'VEHICLE') {
      const booking = await this.prisma.booking.findFirst({
        where: { trip_id: tripId, passenger_user_id: reviewerId, status: 'BOARDED' },
      });
      if (!booking) {
        // Driver reviewing agent/passenger doesn't need booking
        if (reviewerId !== trip.driver_id) {
          throw new ForbiddenException('You did not board this trip');
        }
      }
    }

    // Verify agent reviewed subagent (hierarchy check)
    if (dto.targetType === 'AGENT') {
      const permission = await this.prisma.tripAgentPermission.findFirst({
        where: { trip_id: tripId, agent_id: reviewerId },
      });
      if (!permission) {
        throw new ForbiddenException('You are not an agent on this trip');
      }
    }

    // Check for duplicate review
    const existing = await this.prisma.tripReview.findUnique({
      where: {
        trip_id_reviewer_id_target_type_target_id: {
          trip_id: tripId,
          reviewer_id: reviewerId,
          target_type: dto.targetType as any,
          target_id: dto.targetId,
        },
      },
    });
    if (existing) throw new ConflictException('You already reviewed this target');

    const review = await this.prisma.tripReview.create({
      data: {
        trip_id: tripId,
        booking_id: dto.bookingId,
        reviewer_id: reviewerId,
        target_type: dto.targetType as any,
        target_id: dto.targetId,
        rating: dto.rating,
        tags: dto.tags || [],
        comment: dto.comment,
      },
    });

    // Update target's avg_rating
    await this.updateTargetRating(dto.targetType, dto.targetId);

    return review;
  }

  // ============================================
  // GET REVIEWS
  // ============================================

  async getTripReviews(tripId: string, filters?: {
    targetType?: string;
    targetId?: string;
  }) {
    const where: Prisma.TripReviewWhereInput = { trip_id: tripId };
    if (filters?.targetType) where.target_type = filters.targetType as any;
    if (filters?.targetId) where.target_id = filters.targetId;

    return this.prisma.tripReview.findMany({
      where,
      include: {
        reviewer: { select: { id: true, full_name: true, avatar_url: true } },
      },
      orderBy: { created_at: 'desc' },
    });
  }

  async getUserRating(userId: string) {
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
    }, {} as Record<string, number>);

    return {
      userId,
      avgRating: Math.round(avgRating * 10) / 10,
      totalReviews: reviews.length,
      tags: Object.entries(tagCounts).map(([tag, count]) => ({ tag, count })),
    };
  }

  // ============================================
  // HELPERS
  // ============================================

  private async updateTargetRating(targetType: string, targetId: string) {
    const reviews = await this.prisma.tripReview.findMany({
      where: { target_type: targetType as any, target_id: targetId },
      select: { rating: true },
    });

    if (reviews.length === 0) return;

    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    if (targetType === 'DRIVER' || targetType === 'AGENT') {
      await this.prisma.user.update({
        where: { id: targetId },
        data: { avg_rating: Math.round(avgRating * 10) / 10, total_reviews: reviews.length },
      });
    } else if (targetType === 'VEHICLE') {
      await this.prisma.vehicle.update({
        where: { id: targetId },
        data: { avg_rating: Math.round(avgRating * 10) / 10, total_reviews: reviews.length },
      });
    }
  }
}