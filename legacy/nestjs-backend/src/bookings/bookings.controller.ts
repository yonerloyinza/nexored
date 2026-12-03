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
import { BookingsService } from './bookings.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { CurrentUser } from '../common/decorators';
import { BookingStatus } from '@prisma/client';

@ApiTags('Bookings')
@Controller('trips/:tripId/bookings')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BookingsController {
  constructor(private bookingsService: BookingsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create booking (reserve cupo)' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async create(
    @Param('tripId') tripId: string,
    @CurrentUser('id') soldByUserId: string,
    @Body() dto: {
      passengerName: string;
      passengerPhone: string;
      passengerUserId?: string;
      boardingStopId?: string;
      alightingStopId?: string;
      exactDropoffNote?: string;
      agreedPrice: number;
      hasAppInstalled?: boolean;
    },
  ) {
    return this.bookingsService.create(tripId, soldByUserId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List bookings on trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiQuery({ name: 'status', required: false, isArray: true, enum: BookingStatus })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async list(
    @Param('tripId') tripId: string,
    @Query('status') status?: BookingStatus | BookingStatus[],
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
    return this.bookingsService.findMany({ tripId, status: statusArray, take, cursor });
  }

  @Get('capacity')
  @ApiOperation({ summary: 'Get trip capacity' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async getCapacity(@Param('tripId') tripId: string) {
    return this.bookingsService.getCapacity(tripId);
  }

  @Post(':bookingId/board')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Board passenger (cobro)' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'bookingId', type: 'string' })
  async board(
    @Param('bookingId') bookingId: string,
    @CurrentUser('id') collectorId: string,
    @Body() dto: { collectedAmount: number; lat?: number; lng?: number },
  ) {
    return this.bookingsService.board(bookingId, collectorId, dto);
  }

  @Post(':bookingId/alight')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark passenger alighted' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'bookingId', type: 'string' })
  async alight(@Param('bookingId') bookingId: string) {
    return this.bookingsService.alight(bookingId);
  }

  @Post(':bookingId/no-show')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark passenger no-show' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'bookingId', type: 'string' })
  async markNoShow(@Param('bookingId') bookingId: string) {
    return this.bookingsService.markNoShow(bookingId);
  }

  @Post(':bookingId/cancel')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel booking' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'bookingId', type: 'string' })
  async cancel(
    @Param('bookingId') bookingId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.bookingsService.cancel(bookingId, userId);
  }
}

// Separate controller for booking lookup by ticket code
@Controller('bookings')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BookingsLookupController {
  constructor(private bookingsService: BookingsService) {}

  @Get('code/:ticketCode')
  @ApiOperation({ summary: 'Get booking by ticket code (QR scan)' })
  @ApiParam({ name: 'ticketCode', type: 'string' })
  async getByTicketCode(@Param('ticketCode') ticketCode: string) {
    return this.bookingsService.findByTicketCode(ticketCode);
  }

  @Get(':bookingId')
  @ApiOperation({ summary: 'Get booking by ID' })
  @ApiParam({ name: 'bookingId', type: 'string' })
  async getById(@Param('bookingId') bookingId: string) {
    return this.bookingsService.findById(bookingId);
  }
}