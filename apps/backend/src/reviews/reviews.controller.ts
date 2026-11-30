import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ReviewsService } from './reviews.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';

@ApiTags('Reviews')
@Controller('reviews')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ReviewsController {
  constructor(private reviewsService: ReviewsService) {}

  @Post('trips/:tripId')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create review (verified boarding only)' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async createReview(
    @Param('tripId') tripId: string,
    @CurrentUser('id') reviewerId: string,
    @Body() dto: {
      bookingId?: string;
      targetType: 'DRIVER' | 'VEHICLE' | 'AGENT' | 'PASSENGER';
      targetId: string;
      rating: number;
      tags?: string[];
      comment?: string;
    },
  ) {
    return this.reviewsService.create(tripId, reviewerId, dto);
  }

  @Get('trips/:tripId')
  @ApiOperation({ summary: 'Get trip reviews' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiQuery({ name: 'targetType', required: false, type: String })
  @ApiQuery({ name: 'targetId', required: false, type: String })
  async getTripReviews(
    @Param('tripId') tripId: string,
    @Query('targetType') targetType?: string,
    @Query('targetId') targetId?: string,
  ) {
    return this.reviewsService.getTripReviews(tripId, { targetType, targetId });
  }

  @Get('users/:userId/rating')
  @ApiOperation({ summary: 'Get user rating summary' })
  @ApiParam({ name: 'userId', type: 'string' })
  async getUserRating(@Param('userId') userId: string) {
    return this.reviewsService.getUserRating(userId);
  }
}