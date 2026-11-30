import { Injectable, NotFoundException, ForbiddenException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, TripStatus, Currency, CommissionType } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import * as crypto from 'crypto';

@Injectable()
export class TripsService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // TRIP CRUD
  // ============================================

  async create(driverId: string, dto: {
    vehicleId: string;
    originName: string;
    destinationName: string;
    departureTime: string;
    estimatedArrival?: string;
    totalCapacity?: number;
    basePrice: number;
    currency?: Currency;
    assistantId?: string;
    stops?: { stopOrder: number; stopName: string; lat?: number; lng?: number; segmentPrice?: number; estimatedArrival?: string; isTerminalBreak?: boolean }[];
    agentPermissions?: { agentId: string; parentUserId: string; hierarchyLevel: number; commType: CommissionType; commValue: number; parcelCommValue?: number }[];
  }) {
    // Verify vehicle belongs to driver
    const vehicle = await this.prisma.vehicle.findFirst({
      where: { id: dto.vehicleId, driver_id: driverId },
    });
    if (!vehicle) throw new NotFoundException('Vehicle not found or not owned by driver');

    // Verify assistant if provided
    if (dto.assistantId) {
      const assistant = await this.prisma.user.findUnique({ where: { id: dto.assistantId } });
      if (!assistant) throw new NotFoundException('Assistant not found');
    }

    // Generate BLE session key
    const bleSessionKey = crypto.randomBytes(32).toString('hex');

    // Use vehicle capacity if not specified
    const totalCapacity = dto.totalCapacity || vehicle.total_capacity;

    return this.prisma.$transaction(async (tx) => {
      // Create trip
      const trip = await tx.trip.create({
        data: {
          driver_id: driverId,
          assistant_id: dto.assistantId,
          vehicle_id: dto.vehicleId,
          origin_name: dto.originName,
          destination_name: dto.destinationName,
          departure_time: new Date(dto.departureTime),
          estimated_arrival: dto.estimatedArrival ? new Date(dto.estimatedArrival) : null,
          total_capacity: totalCapacity,
          base_price: dto.basePrice,
          currency: dto.currency || Currency.CUP,
          status: TripStatus.SCHEDULED,
          ble_session_key: bleSessionKey,
        },
      });

      // Create stops
      if (dto.stops && dto.stops.length > 0) {
        await tx.tripStop.createMany({
          data: dto.stops.map((s) => ({
            trip_id: trip.id,
            stop_order: s.stopOrder,
            stop_name: s.stopName,
            lat: s.lat,
            lng: s.lng,
            segment_price: s.segmentPrice,
            estimated_arrival: s.estimatedArrival ? new Date(s.estimatedArrival) : null,
            is_terminal_break: s.isTerminalBreak || false,
          })),
        });
      }

      // Create agent permissions
      if (dto.agentPermissions && dto.agentPermissions.length > 0) {
        await tx.tripAgentPermission.createMany({
          data: dto.agentPermissions.map((ap) => ({
            trip_id: trip.id,
            parent_user_id: ap.parentUserId,
            agent_id: ap.agentId,
            hierarchy_level: ap.hierarchyLevel,
            comm_type: ap.commType,
            comm_value: ap.commValue,
            parcel_comm_value: ap.parcelCommValue || 0,
          })),
        });
      }

      // Create trip event
      await tx.tripEvent.create({
        data: {
          trip_id: trip.id,
          reported_by: driverId,
          event_type: 'trip_created',
          description: `Trip created: ${dto.originName} → ${dto.destinationName}`,
        },
      });

      return tx.trip.findUnique({
        where: { id: trip.id },
        include: {
          stops: { orderBy: { stop_order: 'asc' } },
          vehicle: true,
          agent_permissions: { include: { agent: { select: { id: true, full_name: true } } } },
        },
      });
    });
  }

  async findById(tripId: string, driverId?: string) {
    const trip = await this.prisma.trip.findUnique({
      where: { id: tripId },
      include: {
        stops: { orderBy: { stop_order: 'asc' } },
        vehicle: true,
        driver: { select: { id: true, full_name: true, phone: true, avg_rating: true } },
        assistant: { select: { id: true, full_name: true, phone: true } },
        agent_permissions: { include: { agent: { select: { id: true, full_name: true } }, parent: { select: { id: true, full_name: true } } } },
        events: { orderBy: { created_at: 'desc' }, take: 20 },
      },
    });

    if (!trip) throw new NotFoundException('Trip not found');

    // If driverId is provided, verify ownership
    if (driverId && trip.driver_id !== driverId) {
      throw new ForbiddenException('Not your trip');
    }

    return trip;
  }

  async findMany(filters: {
    driverId?: string;
    agentId?: string;
    status?: TripStatus[];
    fromDate?: Date;
    toDate?: Date;
    take?: number;
    cursor?: string;
  }) {
    const where: Prisma.TripWhereInput = {};

    if (filters.driverId) where.driver_id = filters.driverId;
    if (filters.status?.length) where.status = { in: filters.status };
    if (filters.fromDate || filters.toDate) {
      where.departure_time = {};
      if (filters.fromDate) where.departure_time.gte = filters.fromDate;
      if (filters.toDate) where.departure_time.lte = filters.toDate;
    }

    // If agentId, filter trips where agent has permission
    if (filters.agentId) {
      where.agent_permissions = { some: { agent_id: filters.agentId } };
    }

    const trips = await this.prisma.trip.findMany({
      where,
      orderBy: { departure_time: 'desc' },
      take: (filters.take || 20) + 1,
      cursor: filters.cursor ? { id: filters.cursor } : undefined,
      include: {
        vehicle: { select: { id: true, plate_number: true, model_name: true } },
        driver: { select: { id: true, full_name: true, avg_rating: true } },
        stops: { orderBy: { stop_order: 'asc' }, take: 5 },
        _count: { select: { bookings: true, parcels: true } },
      },
    });

    let nextCursor: string | undefined;
    if (trips.length > (filters.take || 20)) {
      const nextItem = trips.pop();
      nextCursor = nextItem!.id;
    }

    return { items: trips, nextCursor };
  }

  // ============================================
  // TRIP STATUS TRANSITIONS
  // ============================================

  async startTrip(tripId: string, driverId: string) {
    const trip = await this.findById(tripId, driverId);
    if (trip.status !== 'SCHEDULED' && trip.status !== 'BOARDING') {
      throw new ConflictException(`Cannot start trip in status ${trip.status}`);
    }

    const updated = await this.prisma.trip.update({
      where: { id: tripId },
      data: { status: TripStatus.IN_TRANSIT },
    });

    await this.prisma.tripEvent.create({
      data: {
        trip_id: tripId,
        reported_by: driverId,
        event_type: 'trip_started',
        description: 'Trip started',
      },
    });

    return updated;
  }

  async finishTrip(tripId: string, driverId: string) {
    const trip = await this.findById(tripId, driverId);
    if (trip.status !== 'IN_TRANSIT' && trip.status !== 'TERMINAL_STOP') {
      throw new ConflictException(`Cannot finish trip in status ${trip.status}`);
    }

    const updated = await this.prisma.trip.update({
      where: { id: tripId },
      data: { status: TripStatus.FINISHED },
    });

    await this.prisma.tripEvent.create({
      data: {
        trip_id: tripId,
        reported_by: driverId,
        event_type: 'trip_finished',
        description: 'Trip finished',
      },
    });

    return updated;
  }

  async reportBreakdown(tripId: string, driverId: string, description: string, lat?: number, lng?: number) {
    const trip = await this.findById(tripId, driverId);

    const updated = await this.prisma.trip.update({
      where: { id: tripId },
      data: { status: TripStatus.BREAKDOWN },
    });

    await this.prisma.tripEvent.create({
      data: {
        trip_id: tripId,
        reported_by: driverId,
        event_type: 'breakdown',
        description,
        lat,
        lng,
      },
    });

    return updated;
  }

  async transferTrip(tripId: string, driverId: string, rescueTripId: string, reason: string) {
    const trip = await this.findById(tripId, driverId);
    const rescueTrip = await this.findById(rescueTripId);

    if (rescueTrip.status !== 'SCHEDULED' && rescueTrip.status !== 'BOARDING') {
      throw new ConflictException('Rescue trip is not available');
    }

    return this.prisma.$transaction(async (tx) => {
      // Update original trip
      await tx.trip.update({
        where: { id: tripId },
        data: { status: TripStatus.TRANSFERRED, transferred_to_trip_id: rescueTripId },
      });

      // Migrate bookings
      await tx.booking.updateMany({
        where: { trip_id: tripId },
        data: { trip_id: rescueTripId, status: 'TRANSFERRED' },
      });

      // Migrate parcels
      await tx.parcel.updateMany({
        where: { trip_id: tripId },
        data: { trip_id: rescueTripId, status: 'transferred' },
      });

      // Create trip event
      await tx.tripEvent.create({
        data: {
          trip_id: tripId,
          reported_by: driverId,
          event_type: 'transfer_completed',
          description: `Transferred to trip ${rescueTripId}: ${reason}`,
        },
      });

      return tx.trip.findUnique({ where: { id: tripId } });
    });
  }

  async updateGps(tripId: string, driverId: string, lat: number, lng: number) {
    const trip = await this.findById(tripId, driverId);

    await this.prisma.trip.update({
      where: { id: tripId },
      data: {
        current_lat: lat,
        current_lng: lng,
        last_gps_at: new Date(),
      },
    });

    return { success: true };
  }

  // ============================================
  // CAPACITY CALCULATION
  // ============================================

  async getCapacity(tripId: string) {
    const trip = await this.prisma.trip.findUnique({
      where: { id: tripId },
      select: { total_capacity: true },
    });

    if (!trip) throw new NotFoundException('Trip not found');

    const [reserved, boarded, noShow] = await Promise.all([
      this.prisma.booking.count({ where: { trip_id: tripId, status: 'RESERVED' } }),
      this.prisma.booking.count({ where: { trip_id: tripId, status: 'BOARDED' } }),
      this.prisma.booking.count({ where: { trip_id: tripId, status: 'NO_SHOW' } }),
    ]);

    const available = trip.total_capacity - reserved - boarded;

    return {
      total: trip.total_capacity,
      reserved,
      boarded,
      noShow,
      available: Math.max(0, available),
      occupancyPercent: Math.round(((reserved + boarded) / trip.total_capacity) * 100),
    };
  }

  // ============================================
  // STOPS MANAGEMENT
  // ============================================

  async addStop(tripId: string, driverId: string, stop: {
    stopOrder: number;
    stopName: string;
    lat?: number;
    lng?: number;
    segmentPrice?: number;
    estimatedArrival?: string;
    isTerminalBreak?: boolean;
  }) {
    const trip = await this.findById(tripId, driverId);

    return this.prisma.tripStop.create({
      data: {
        trip_id: tripId,
        stop_order: stop.stopOrder,
        stop_name: stop.stopName,
        lat: stop.lat,
        lng: stop.lng,
        segment_price: stop.segmentPrice,
        estimated_arrival: stop.estimatedArrival ? new Date(stop.estimatedArrival) : null,
        is_terminal_break: stop.isTerminalBreak || false,
      },
    });
  }

  async updateStop(tripId: string, stopId: string, driverId: string, data: Partial<{
    stopName: string;
    lat: number;
    lng: number;
    segmentPrice: number;
    estimatedArrival: string;
    isTerminalBreak: boolean;
  }>) {
    const trip = await this.findById(tripId, driverId);

    return this.prisma.tripStop.update({
      where: { id: stopId },
      data: {
        stop_name: data.stopName,
        lat: data.lat,
        lng: data.lng,
        segment_price: data.segmentPrice,
        estimated_arrival: data.estimatedArrival ? new Date(data.estimatedArrival) : null,
        is_terminal_break: data.isTerminalBreak,
      },
    });
  }

  async removeStop(tripId: string, stopId: string, driverId: string) {
    const trip = await this.findById(tripId, driverId);

    await this.prisma.tripStop.delete({ where: { id: stopId } });
    return { message: 'Stop removed' };
  }

  // ============================================
  // AGENT PERMISSIONS ON TRIP
  // ============================================

  async linkAgent(tripId: string, driverId: string, data: {
    agentId: string;
    parentUserId: string;
    hierarchyLevel: number;
    commType: CommissionType;
    commValue: number;
    parcelCommValue?: number;
  }) {
    const trip = await this.findById(tripId, driverId);

    // Verify agent exists
    const agent = await this.prisma.user.findUnique({ where: { id: data.agentId } });
    if (!agent) throw new NotFoundException('Agent not found');

    return this.prisma.tripAgentPermission.create({
      data: {
        trip_id: tripId,
        parent_user_id: data.parentUserId,
        agent_id: data.agentId,
        hierarchy_level: data.hierarchyLevel,
        comm_type: data.commType,
        comm_value: data.commValue,
        parcel_comm_value: data.parcelCommValue || 0,
      },
    });
  }

  async unlinkAgent(tripId: string, driverId: string, agentId: string) {
    const trip = await this.findById(tripId, driverId);

    await this.prisma.tripAgentPermission.deleteMany({
      where: { trip_id: tripId, agent_id: agentId },
    });

    return { message: 'Agent unlinked from trip' };
  }

  async getTripAgents(tripId: string) {
    return this.prisma.tripAgentPermission.findMany({
      where: { trip_id: tripId },
      include: {
        agent: { select: { id: true, full_name: true, phone: true, avg_rating: true } },
        parent: { select: { id: true, full_name: true } },
      },
      orderBy: { hierarchy_level: 'asc' },
    });
  }

  // ============================================
  // VEHICLE CRUD
  // ============================================

  async createVehicle(driverId: string, data: {
    plateNumber: string;
    modelName: string;
    totalCapacity: number;
    hasAc?: boolean;
    photoUrl?: string;
  }) {
    return this.prisma.vehicle.create({
      data: {
        driver_id: driverId,
        plate_number: data.plateNumber,
        model_name: data.modelName,
        total_capacity: data.totalCapacity,
        has_ac: data.hasAc ?? true,
        photo_url: data.photoUrl,
      },
    });
  }

  async getVehicles(driverId: string) {
    return this.prisma.vehicle.findMany({
      where: { driver_id: driverId },
      orderBy: { created_at: 'desc' },
    });
  }

  async updateVehicle(vehicleId: string, driverId: string, data: Partial<{
    plateNumber: string;
    modelName: string;
    totalCapacity: number;
    hasAc: boolean;
    photoUrl: string;
  }>) {
    const vehicle = await this.prisma.vehicle.findFirst({
      where: { id: vehicleId, driver_id: driverId },
    });
    if (!vehicle) throw new NotFoundException('Vehicle not found');

    return this.prisma.vehicle.update({
      where: { id: vehicleId },
      data: {
        plate_number: data.plateNumber,
        model_name: data.modelName,
        total_capacity: data.totalCapacity,
        has_ac: data.hasAc,
        photo_url: data.photoUrl,
      },
    });
  }
}