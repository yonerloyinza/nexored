import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { TripsService } from './trips.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser, CurrentBusinessId, IdempotencyKey } from '../common/decorators';
import { TripStatus } from '@prisma/client';
import { Role } from '@prisma/client';

@ApiTags('Trips')
@Controller('trips')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TripsController {
  constructor(private tripsService: TripsService) {}

  // ============================================
  // VEHICLES
  // ============================================

  @Post('vehicles')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a vehicle' })
  async createVehicle(
    @CurrentUser('id') driverId: string,
    @Body() dto: { plateNumber: string; modelName: string; totalCapacity: number; hasAc?: boolean; photoUrl?: string },
  ) {
    return this.tripsService.createVehicle(driverId, dto);
  }

  @Get('vehicles')
  @ApiOperation({ summary: 'Get my vehicles' })
  async getVehicles(@CurrentUser('id') driverId: string) {
    return this.tripsService.getVehicles(driverId);
  }

  @Patch('vehicles/:vehicleId')
  @ApiOperation({ summary: 'Update vehicle' })
  @ApiParam({ name: 'vehicleId', type: 'string' })
  async updateVehicle(
    @CurrentUser('id') driverId: string,
    @Param('vehicleId') vehicleId: string,
    @Body() dto: Partial<{ plateNumber: string; modelName: string; totalCapacity: number; hasAc: boolean; photoUrl: string }>,
  ) {
    return this.tripsService.updateVehicle(vehicleId, driverId, dto);
  }

  // ============================================
  // TRIPS CRUD
  // ============================================

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new trip' })
  async createTrip(
    @CurrentUser('id') driverId: string,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: {
      vehicleId: string;
      originName: string;
      destinationName: string;
      departureTime: string;
      estimatedArrival?: string;
      totalCapacity?: number;
      basePrice: number;
      currency?: string;
      assistantId?: string;
      stops?: { stopOrder: number; stopName: string; lat?: number; lng?: number; segmentPrice?: number; estimatedArrival?: string; isTerminalBreak?: boolean }[];
      agentPermissions?: { agentId: string; parentUserId: string; hierarchyLevel: number; commType: string; commValue: number; parcelCommValue?: number }[];
    },
  ) {
    return this.tripsService.create(driverId, {
      ...dto,
      currency: dto.currency as any,
      agentPermissions: dto.agentPermissions?.map((ap) => ({
        ...ap,
        commType: ap.commType as any,
      })),
    });
  }

  @Get()
  @ApiOperation({ summary: 'List trips with filters' })
  @ApiQuery({ name: 'status', required: false, isArray: true, enum: TripStatus })
  @ApiQuery({ name: 'fromDate', required: false, type: String })
  @ApiQuery({ name: 'toDate', required: false, type: String })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async listTrips(
    @CurrentUser('id') driverId: string,
    @Query('status') status?: TripStatus | TripStatus[],
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
    return this.tripsService.findMany({
      driverId,
      status: statusArray,
      fromDate: fromDate ? new Date(fromDate) : undefined,
      toDate: toDate ? new Date(toDate) : undefined,
      take,
      cursor,
    });
  }

  @Get(':tripId')
  @ApiOperation({ summary: 'Get trip by ID' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async getTrip(@Param('tripId') tripId: string) {
    return this.tripsService.findById(tripId);
  }

  // ============================================
  // TRIP STATUS TRANSITIONS
  // ============================================

  @Post(':tripId/start')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Start trip (status → in_transit)' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async startTrip(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
  ) {
    return this.tripsService.startTrip(tripId, driverId);
  }

  @Post(':tripId/finish')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Finish trip (status → finished)' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async finishTrip(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
  ) {
    return this.tripsService.finishTrip(tripId, driverId);
  }

  @Post(':tripId/breakdown')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Report breakdown' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async reportBreakdown(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Body() dto: { description: string; lat?: number; lng?: number },
  ) {
    return this.tripsService.reportBreakdown(tripId, driverId, dto.description, dto.lat, dto.lng);
  }

  @Post(':tripId/transfer')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Transfer trip to rescue vehicle' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async transferTrip(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Body() dto: { rescueTripId: string; reason: string },
  ) {
    return this.tripsService.transferTrip(tripId, driverId, dto.rescueTripId, dto.reason);
  }

  @Post(':tripId/gps')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update GPS location' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async updateGps(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Body() dto: { lat: number; lng: number },
  ) {
    return this.tripsService.updateGps(tripId, driverId, dto.lat, dto.lng);
  }

  // ============================================
  // CAPACITY
  // ============================================

  @Get(':tripId/capacity')
  @ApiOperation({ summary: 'Get real-time capacity' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async getCapacity(@Param('tripId') tripId: string) {
    return this.tripsService.getCapacity(tripId);
  }

  // ============================================
  // STOPS
  // ============================================

  @Post(':tripId/stops')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add a stop to trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async addStop(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Body() dto: { stopOrder: number; stopName: string; lat?: number; lng?: number; segmentPrice?: number; estimatedArrival?: string; isTerminalBreak?: boolean },
  ) {
    return this.tripsService.addStop(tripId, driverId, dto);
  }

  @Patch(':tripId/stops/:stopId')
  @ApiOperation({ summary: 'Update a stop' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'stopId', type: 'string' })
  async updateStop(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Param('stopId') stopId: string,
    @Body() dto: Partial<{ stopName: string; lat: number; lng: number; segmentPrice: number; estimatedArrival: string; isTerminalBreak: boolean }>,
  ) {
    return this.tripsService.updateStop(tripId, stopId, driverId, dto);
  }

  @Delete(':tripId/stops/:stopId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove a stop' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'stopId', type: 'string' })
  async removeStop(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Param('stopId') stopId: string,
  ) {
    return this.tripsService.removeStop(tripId, stopId, driverId);
  }

  // ============================================
  // AGENT PERMISSIONS
  // ============================================

  @Post(':tripId/agents')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Link agent to trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async linkAgent(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Body() dto: { agentId: string; parentUserId: string; hierarchyLevel: number; commType: string; commValue: number; parcelCommValue?: number },
  ) {
    return this.tripsService.linkAgent(tripId, driverId, {
      ...dto,
      commType: dto.commType as any,
    });
  }

  @Get(':tripId/agents')
  @ApiOperation({ summary: 'Get trip agents' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async getTripAgents(@Param('tripId') tripId: string) {
    return this.tripsService.getTripAgents(tripId);
  }

  @Delete(':tripId/agents/:agentId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Unlink agent from trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'agentId', type: 'string' })
  async unlinkAgent(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Param('agentId') agentId: string,
  ) {
    return this.tripsService.unlinkAgent(tripId, driverId, agentId);
  }

  // ============================================
  // AGENT: Get my trips
  // ============================================

  @Get('agent/my-trips')
  @ApiOperation({ summary: 'Get agent trips (Torre de Control)' })
  @ApiQuery({ name: 'status', required: false, isArray: true, enum: TripStatus })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async getAgentTrips(
    @CurrentUser('id') agentId: string,
    @Query('status') status?: TripStatus | TripStatus[],
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
    return this.tripsService.findMany({
      agentId,
      status: statusArray,
      take,
      cursor,
    });
  }
}