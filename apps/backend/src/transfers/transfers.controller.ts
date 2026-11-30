import {
  Controller,
  Post,
  Param,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { TransfersService } from './transfers.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';

@ApiTags('Transfers')
@Controller('transfers')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TransfersController {
  constructor(private transfersService: TransfersService) {}

  @Post('trips/:tripId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Transfer trip to rescue vehicle' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async transferTrip(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Body() dto: { rescueTripId: string; reason: string },
  ) {
    return this.transfersService.transferTrip(tripId, driverId, dto);
  }

  @Post('bookings/:bookingId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Transfer individual booking' })
  @ApiParam({ name: 'bookingId', type: 'string' })
  async transferBooking(
    @CurrentUser('id') userId: string,
    @Param('bookingId') bookingId: string,
    @Body() dto: { rescueTripId: string; reason: string },
  ) {
    return this.transfersService.transferBooking(bookingId, userId, dto);
  }
}