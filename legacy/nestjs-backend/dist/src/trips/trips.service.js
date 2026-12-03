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
exports.TripsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const crypto = require("crypto");
let TripsService = class TripsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(driverId, dto) {
        const vehicle = await this.prisma.vehicle.findFirst({
            where: { id: dto.vehicleId, driver_id: driverId },
        });
        if (!vehicle)
            throw new common_1.NotFoundException('Vehicle not found or not owned by driver');
        if (dto.assistantId) {
            const assistant = await this.prisma.user.findUnique({ where: { id: dto.assistantId } });
            if (!assistant)
                throw new common_1.NotFoundException('Assistant not found');
        }
        const bleSessionKey = crypto.randomBytes(32).toString('hex');
        const totalCapacity = dto.totalCapacity || vehicle.total_capacity;
        return this.prisma.$transaction(async (tx) => {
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
                    currency: dto.currency || client_1.Currency.CUP,
                    status: client_1.TripStatus.SCHEDULED,
                    ble_session_key: bleSessionKey,
                },
            });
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
    async findById(tripId, driverId) {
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
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        if (driverId && trip.driver_id !== driverId) {
            throw new common_1.ForbiddenException('Not your trip');
        }
        return trip;
    }
    async findMany(filters) {
        const where = {};
        if (filters.driverId)
            where.driver_id = filters.driverId;
        if (filters.status?.length)
            where.status = { in: filters.status };
        if (filters.fromDate || filters.toDate) {
            where.departure_time = {};
            if (filters.fromDate)
                where.departure_time.gte = filters.fromDate;
            if (filters.toDate)
                where.departure_time.lte = filters.toDate;
        }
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
        let nextCursor;
        if (trips.length > (filters.take || 20)) {
            const nextItem = trips.pop();
            nextCursor = nextItem.id;
        }
        return { items: trips, nextCursor };
    }
    async startTrip(tripId, driverId) {
        const trip = await this.findById(tripId, driverId);
        if (trip.status !== 'SCHEDULED' && trip.status !== 'BOARDING') {
            throw new common_1.ConflictException(`Cannot start trip in status ${trip.status}`);
        }
        const updated = await this.prisma.trip.update({
            where: { id: tripId },
            data: { status: client_1.TripStatus.IN_TRANSIT },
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
    async finishTrip(tripId, driverId) {
        const trip = await this.findById(tripId, driverId);
        if (trip.status !== 'IN_TRANSIT' && trip.status !== 'TERMINAL_STOP') {
            throw new common_1.ConflictException(`Cannot finish trip in status ${trip.status}`);
        }
        const updated = await this.prisma.trip.update({
            where: { id: tripId },
            data: { status: client_1.TripStatus.FINISHED },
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
    async reportBreakdown(tripId, driverId, description, lat, lng) {
        const trip = await this.findById(tripId, driverId);
        const updated = await this.prisma.trip.update({
            where: { id: tripId },
            data: { status: client_1.TripStatus.BREAKDOWN },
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
    async transferTrip(tripId, driverId, rescueTripId, reason) {
        const trip = await this.findById(tripId, driverId);
        const rescueTrip = await this.findById(rescueTripId);
        if (rescueTrip.status !== 'SCHEDULED' && rescueTrip.status !== 'BOARDING') {
            throw new common_1.ConflictException('Rescue trip is not available');
        }
        return this.prisma.$transaction(async (tx) => {
            await tx.trip.update({
                where: { id: tripId },
                data: { status: client_1.TripStatus.TRANSFERRED, transferred_to_trip_id: rescueTripId },
            });
            await tx.booking.updateMany({
                where: { trip_id: tripId },
                data: { trip_id: rescueTripId, status: 'TRANSFERRED' },
            });
            await tx.parcel.updateMany({
                where: { trip_id: tripId },
                data: { trip_id: rescueTripId, status: 'transferred' },
            });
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
    async updateGps(tripId, driverId, lat, lng) {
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
    async getCapacity(tripId) {
        const trip = await this.prisma.trip.findUnique({
            where: { id: tripId },
            select: { total_capacity: true },
        });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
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
    async addStop(tripId, driverId, stop) {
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
    async updateStop(tripId, stopId, driverId, data) {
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
    async removeStop(tripId, stopId, driverId) {
        const trip = await this.findById(tripId, driverId);
        await this.prisma.tripStop.delete({ where: { id: stopId } });
        return { message: 'Stop removed' };
    }
    async linkAgent(tripId, driverId, data) {
        const trip = await this.findById(tripId, driverId);
        const agent = await this.prisma.user.findUnique({ where: { id: data.agentId } });
        if (!agent)
            throw new common_1.NotFoundException('Agent not found');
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
    async unlinkAgent(tripId, driverId, agentId) {
        const trip = await this.findById(tripId, driverId);
        await this.prisma.tripAgentPermission.deleteMany({
            where: { trip_id: tripId, agent_id: agentId },
        });
        return { message: 'Agent unlinked from trip' };
    }
    async getTripAgents(tripId) {
        return this.prisma.tripAgentPermission.findMany({
            where: { trip_id: tripId },
            include: {
                agent: { select: { id: true, full_name: true, phone: true, avg_rating: true } },
                parent: { select: { id: true, full_name: true } },
            },
            orderBy: { hierarchy_level: 'asc' },
        });
    }
    async createVehicle(driverId, data) {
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
    async getVehicles(driverId) {
        return this.prisma.vehicle.findMany({
            where: { driver_id: driverId },
            orderBy: { created_at: 'desc' },
        });
    }
    async updateVehicle(vehicleId, driverId, data) {
        const vehicle = await this.prisma.vehicle.findFirst({
            where: { id: vehicleId, driver_id: driverId },
        });
        if (!vehicle)
            throw new common_1.NotFoundException('Vehicle not found');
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
};
exports.TripsService = TripsService;
exports.TripsService = TripsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TripsService);
//# sourceMappingURL=trips.service.js.map