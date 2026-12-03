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
import { ParcelsService } from './parcels.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';

@ApiTags('Parcels')
@Controller('parcels')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ParcelsController {
  constructor(private parcelsService: ParcelsService) {}

  @Post('trips/:tripId')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register parcel on trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async create(
    @Param('tripId') tripId: string,
    @CurrentUser('id') soldByUserId: string,
    @Body() dto: {
      senderName: string;
      senderPhone: string;
      receiverName: string;
      receiverPhone: string;
      deliveryStopId?: string;
      deliveryNote?: string;
      description: string;
      photoUrl?: string;
      feeAmount: number;
      isPaid?: boolean;
      clientSyncId?: string;
    },
  ) {
    return this.parcelsService.create(tripId, soldByUserId, dto);
  }

  @Get('trips/:tripId')
  @ApiOperation({ summary: 'List parcels on trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiQuery({ name: 'status', required: false, isArray: true })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async listOnTrip(
    @Param('tripId') tripId: string,
    @Query('status') status?: string | string[],
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
    return this.parcelsService.findMany({ tripId, status: statusArray, take, cursor });
  }

  @Get('track/:trackingCode')
  @ApiOperation({ summary: 'Track parcel (public)' })
  @ApiParam({ name: 'trackingCode', type: 'string' })
  async track(@Param('trackingCode') trackingCode: string) {
    return this.parcelsService.findByTrackingCode(trackingCode);
  }

  @Get(':parcelId')
  @ApiOperation({ summary: 'Get parcel by ID' })
  @ApiParam({ name: 'parcelId', type: 'string' })
  async getById(@Param('parcelId') parcelId: string) {
    return this.parcelsService.findById(parcelId);
  }

  @Post(':parcelId/deliver')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark parcel delivered' })
  @ApiParam({ name: 'parcelId', type: 'string' })
  async deliver(
    @Param('parcelId') parcelId: string,
    @CurrentUser('id') userId: string,
    @Body() dto?: { deliveredAt?: string },
  ) {
    return this.parcelsService.markDelivered(parcelId, userId, dto);
  }

  @Post(':parcelId/pay')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark parcel paid' })
  @ApiParam({ name: 'parcelId', type: 'string' })
  async markPaid(
    @Param('parcelId') parcelId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.parcelsService.markPaid(parcelId, userId);
  }

  @Post(':parcelId/transfer')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Transfer parcel to rescue trip' })
  @ApiParam({ name: 'parcelId', type: 'string' })
  async transfer(
    @Param('parcelId') parcelId: string,
    @CurrentUser('id') userId: string,
    @Body() dto: { rescueTripId: string },
  ) {
    return this.parcelsService.transfer(parcelId, userId, dto.rescueTripId);
  }
}