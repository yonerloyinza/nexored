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
exports.AgentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let AgentsService = class AgentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createLink(driverId, dto) {
        const driver = await this.prisma.user.findUnique({ where: { id: driverId } });
        if (!driver)
            throw new common_1.NotFoundException('Driver not found');
        const agent = await this.prisma.user.findUnique({ where: { id: dto.agentId } });
        if (!agent)
            throw new common_1.NotFoundException('Agent not found');
        const parent = await this.prisma.user.findUnique({ where: { id: dto.parentUserId } });
        if (!parent)
            throw new common_1.NotFoundException('Parent user not found');
        return this.prisma.agentNetworkLink.create({
            data: {
                driver_id: driverId,
                parent_user_id: dto.parentUserId,
                agent_id: dto.agentId,
                hierarchy_level: dto.hierarchyLevel,
                default_comm_type: dto.defaultCommType,
                default_comm_value: dto.defaultCommValue,
                default_parcel_comm_value: dto.defaultParcelCommValue || 0,
                is_active: true,
            },
            include: {
                agent: { select: { id: true, full_name: true, phone: true, avg_rating: true } },
                parent: { select: { id: true, full_name: true } },
            },
        });
    }
    async getLinks(driverId, filters) {
        const where = { driver_id: driverId };
        if (filters?.agentId)
            where.agent_id = filters.agentId;
        if (filters?.isActive !== undefined)
            where.is_active = filters.isActive;
        return this.prisma.agentNetworkLink.findMany({
            where,
            include: {
                agent: { select: { id: true, full_name: true, phone: true, avg_rating: true, total_reviews: true } },
                parent: { select: { id: true, full_name: true } },
            },
            orderBy: { hierarchy_level: 'asc' },
        });
    }
    async getAgentLinks(agentId) {
        return this.prisma.agentNetworkLink.findMany({
            where: { agent_id: agentId, is_active: true },
            include: {
                driver: { select: { id: true, full_name: true, phone: true, avg_rating: true } },
                parent: { select: { id: true, full_name: true } },
            },
            orderBy: { created_at: 'desc' },
        });
    }
    async updateLink(linkId, driverId, data) {
        const link = await this.prisma.agentNetworkLink.findFirst({
            where: { id: linkId, driver_id: driverId },
        });
        if (!link)
            throw new common_1.NotFoundException('Link not found');
        return this.prisma.agentNetworkLink.update({
            where: { id: linkId },
            data: {
                hierarchy_level: data.hierarchyLevel,
                default_comm_type: data.defaultCommType,
                default_comm_value: data.defaultCommValue,
                default_parcel_comm_value: data.defaultParcelCommValue,
                is_active: data.isActive,
            },
            include: {
                agent: { select: { id: true, full_name: true, phone: true } },
                parent: { select: { id: true, full_name: true } },
            },
        });
    }
    async deactivateLink(linkId, driverId) {
        const link = await this.prisma.agentNetworkLink.findFirst({
            where: { id: linkId, driver_id: driverId },
        });
        if (!link)
            throw new common_1.NotFoundException('Link not found');
        return this.prisma.agentNetworkLink.update({
            where: { id: linkId },
            data: { is_active: false },
        });
    }
    async linkAgentToTrip(tripId, driverId, dto) {
        const trip = await this.prisma.trip.findFirst({
            where: { id: tripId, driver_id: driverId },
        });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found or not owned by driver');
        const agent = await this.prisma.user.findUnique({ where: { id: dto.agentId } });
        if (!agent)
            throw new common_1.NotFoundException('Agent not found');
        return this.prisma.tripAgentPermission.create({
            data: {
                trip_id: tripId,
                parent_user_id: dto.parentUserId,
                agent_id: dto.agentId,
                hierarchy_level: dto.hierarchyLevel,
                comm_type: dto.commType,
                comm_value: dto.commValue,
                parcel_comm_value: dto.parcelCommValue || 0,
            },
            include: {
                agent: { select: { id: true, full_name: true, phone: true, avg_rating: true } },
                parent: { select: { id: true, full_name: true } },
            },
        });
    }
    async getTripAgents(tripId) {
        return this.prisma.tripAgentPermission.findMany({
            where: { trip_id: tripId },
            include: {
                agent: { select: { id: true, full_name: true, phone: true, avg_rating: true, total_reviews: true } },
                parent: { select: { id: true, full_name: true } },
            },
            orderBy: { hierarchy_level: 'asc' },
        });
    }
    async updateTripAgentPermission(permissionId, driverId, data) {
        const permission = await this.prisma.tripAgentPermission.findUnique({
            where: { id: permissionId },
            include: { trip: true },
        });
        if (!permission)
            throw new common_1.NotFoundException('Permission not found');
        if (permission.trip.driver_id !== driverId)
            throw new common_1.ForbiddenException('Not your trip');
        return this.prisma.tripAgentPermission.update({
            where: { id: permissionId },
            data: {
                hierarchy_level: data.hierarchyLevel,
                comm_type: data.commType,
                comm_value: data.commValue,
                parcel_comm_value: data.parcelCommValue,
            },
            include: {
                agent: { select: { id: true, full_name: true } },
                parent: { select: { id: true, full_name: true } },
            },
        });
    }
    async removeTripAgent(permissionId, driverId) {
        const permission = await this.prisma.tripAgentPermission.findUnique({
            where: { id: permissionId },
            include: { trip: true },
        });
        if (!permission)
            throw new common_1.NotFoundException('Permission not found');
        if (permission.trip.driver_id !== driverId)
            throw new common_1.ForbiddenException('Not your trip');
        await this.prisma.tripAgentPermission.delete({ where: { id: permissionId } });
        return { message: 'Agent removed from trip' };
    }
    async getAgentTrips(agentId, filters) {
        const where = {
            agent_permissions: { some: { agent_id: agentId } },
        };
        if (filters?.status?.length)
            where.status = { in: filters.status };
        if (filters?.fromDate || filters?.toDate) {
            where.departure_time = {};
            if (filters.fromDate)
                where.departure_time.gte = filters.fromDate;
            if (filters.toDate)
                where.departure_time.lte = filters.toDate;
        }
        const trips = await this.prisma.trip.findMany({
            where,
            orderBy: { departure_time: 'desc' },
            take: (filters?.take || 20) + 1,
            cursor: filters?.cursor ? { id: filters.cursor } : undefined,
            include: {
                vehicle: { select: { id: true, plate_number: true, model_name: true } },
                driver: { select: { id: true, full_name: true, avg_rating: true } },
                stops: { orderBy: { stop_order: 'asc' }, take: 5 },
                _count: { select: { bookings: true, parcels: true } },
                agent_permissions: {
                    where: { agent_id: agentId },
                    select: { hierarchy_level: true, comm_type: true, comm_value: true, parcel_comm_value: true },
                },
            },
        });
        let nextCursor;
        if (trips.length > (filters?.take || 20)) {
            const nextItem = trips.pop();
            nextCursor = nextItem.id;
        }
        return { items: trips, nextCursor };
    }
    async getSubordinates(tripId, userId) {
        const result = await this.prisma.$queryRaw `
      SELECT agent_id FROM get_subordinate_agents(${tripId}::uuid, ${userId}::uuid)
    `;
        return result.map((r) => r.agent_id);
    }
    async getSubordinateTree(tripId, userId) {
        const permissions = await this.prisma.tripAgentPermission.findMany({
            where: { trip_id: tripId },
            select: { agent_id: true, parent_user_id: true, hierarchy_level: true },
        });
        const tree = [];
        const visited = new Set();
        function traverse(parentId, level) {
            for (const p of permissions) {
                if (p.parent_user_id === parentId && !visited.has(p.agent_id)) {
                    visited.add(p.agent_id);
                    tree.push({ agentId: p.agent_id, level });
                    traverse(p.agent_id, level + 1);
                }
            }
        }
        traverse(userId, 1);
        return tree;
    }
};
exports.AgentsService = AgentsService;
exports.AgentsService = AgentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AgentsService);
//# sourceMappingURL=agents.service.js.map