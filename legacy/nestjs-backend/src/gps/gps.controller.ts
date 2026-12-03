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
import { GpsService } from './gps.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';

@ApiTags('GPS')
@Controller('gps')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class GpsController {
  constructor(private gpsService: GpsService) {}

  @Post('trips/:tripId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update GPS location for trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async updateLocation(
    @Param('tripId') tripId: string,
    @CurrentUser('id') driverId: string,
    @Body() dto: { lat: number; lng: number; speed?: number },
  ) {
    return this.gpsService.updateLocation(tripId, driverId, dto.lat, dto.lng, dto.speed);
  }

  @Get('trips/:tripId')
  @ApiOperation({ summary: 'Get current GPS location for trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async getLocation(@Param('tripId') tripId: string) {
    return this.gpsService.getLocation(tripId);
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Get trips near a location' })
  @ApiQuery({ name: 'lat', required: true, type: Number })
  @ApiQuery({ name: 'lng', required: true, type: Number })
  @ApiQuery({ name: 'radiusKm', required: false, type: Number })
  async getNearby(
    @Query('lat') lat: number,
    @Query('lng') lng: number,
    @Query('radiusKm') radiusKm?: number,
  ) {
    return this.gpsService.getNearbyTrips(lat, lng, radiusKm);
  }
}