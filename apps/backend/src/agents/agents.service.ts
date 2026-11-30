import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, CommissionType } from '@prisma/client';

@Injectable()
export class AgentsService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // AGENT NETWORK LINKS (Permanent Commercial Relationship)
  // ============================================

  async createLink(driverId: string, dto: {
    parentUserId: string;
    agentId: string;
    hierarchyLevel: number;
    defaultCommType: CommissionType;
    defaultCommValue: number;
    defaultParcelCommValue?: number;
  }) {
    // Verify driver owns the operation
    const driver = await this.prisma.user.findUnique({ where: { id: driverId } });
    if (!driver) throw new NotFoundException('Driver not found');

    // Verify agent exists
    const agent = await this.prisma.user.findUnique({ where: { id: dto.agentId } });
    if (!agent) throw new NotFoundException('Agent not found');

    // Verify parent exists
    const parent = await this.prisma.user.findUnique({ where: { id: dto.parentUserId } });
    if (!parent) throw new NotFoundException('Parent user not found');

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

  async getLinks(driverId: string, filters?: { agentId?: string; isActive?: boolean }) {
    const where: Prisma.AgentNetworkLinkWhereInput = { driver_id: driverId };
    if (filters?.agentId) where.agent_id = filters.agentId;
    if (filters?.isActive !== undefined) where.is_active = filters.isActive;

    return this.prisma.agentNetworkLink.findMany({
      where,
      include: {
        agent: { select: { id: true, full_name: true, phone: true, avg_rating: true, total_reviews: true } },
        parent: { select: { id: true, full_name: true } },
      },
      orderBy: { hierarchy_level: 'asc' },
    });
  }

  async getAgentLinks(agentId: string) {
    // Get all links where this user is an agent (for any driver)
    return this.prisma.agentNetworkLink.findMany({
      where: { agent_id: agentId, is_active: true },
      include: {
        driver: { select: { id: true, full_name: true, phone: true, avg_rating: true } },
        parent: { select: { id: true, full_name: true } },
      },
      orderBy: { created_at: 'desc' },
    });
  }

  async updateLink(linkId: string, driverId: string, data: Partial<{
    hierarchyLevel: number;
    defaultCommType: CommissionType;
    defaultCommValue: number;
    defaultParcelCommValue: number;
    isActive: boolean;
  }>) {
    const link = await this.prisma.agentNetworkLink.findFirst({
      where: { id: linkId, driver_id: driverId },
    });
    if (!link) throw new NotFoundException('Link not found');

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

  async deactivateLink(linkId: string, driverId: string) {
    const link = await this.prisma.agentNetworkLink.findFirst({
      where: { id: linkId, driver_id: driverId },
    });
    if (!link) throw new NotFoundException('Link not found');

    return this.prisma.agentNetworkLink.update({
      where: { id: linkId },
      data: { is_active: false },
    });
  }

  // ============================================
  // TRIP AGENT PERMISSIONS
  // ============================================

  async linkAgentToTrip(tripId: string, driverId: string, dto: {
    agentId: string;
    parentUserId: string;
    hierarchyLevel: number;
    commType: CommissionType;
    commValue: number;
    parcelCommValue?: number;
  }) {
    const trip = await this.prisma.trip.findFirst({
      where: { id: tripId, driver_id: driverId },
    });
    if (!trip) throw new NotFoundException('Trip not found or not owned by driver');

    const agent = await this.prisma.user.findUnique({ where: { id: dto.agentId } });
    if (!agent) throw new NotFoundException('Agent not found');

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

  async getTripAgents(tripId: string) {
    return this.prisma.tripAgentPermission.findMany({
      where: { trip_id: tripId },
      include: {
        agent: { select: { id: true, full_name: true, phone: true, avg_rating: true, total_reviews: true } },
        parent: { select: { id: true, full_name: true } },
      },
      orderBy: { hierarchy_level: 'asc' },
    });
  }

  async updateTripAgentPermission(permissionId: string, driverId: string, data: Partial<{
    hierarchyLevel: number;
    commType: CommissionType;
    commValue: number;
    parcelCommValue: number;
  }>) {
    const permission = await this.prisma.tripAgentPermission.findUnique({
      where: { id: permissionId },
      include: { trip: true },
    });
    if (!permission) throw new NotFoundException('Permission not found');
    if (permission.trip.driver_id !== driverId) throw new ForbiddenException('Not your trip');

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

  async removeTripAgent(permissionId: string, driverId: string) {
    const permission = await this.prisma.tripAgentPermission.findUnique({
      where: { id: permissionId },
      include: { trip: true },
    });
    if (!permission) throw new NotFoundException('Permission not found');
    if (permission.trip.driver_id !== driverId) throw new ForbiddenException('Not your trip');

    await this.prisma.tripAgentPermission.delete({ where: { id: permissionId } });
    return { message: 'Agent removed from trip' };
  }

  // ============================================
  // AGENT'S TRIPS (Torre de Control)
  // ============================================

  async getAgentTrips(agentId: string, filters?: {
    status?: string[];
    fromDate?: Date;
    toDate?: Date;
    take?: number;
    cursor?: string;
  }) {
    const where: Prisma.TripWhereInput = {
      agent_permissions: { some: { agent_id: agentId } },
    };

    if (filters?.status?.length) where.status = { in: filters.status as any };
    if (filters?.fromDate || filters?.toDate) {
      where.departure_time = {};
      if (filters.fromDate) where.departure_time.gte = filters.fromDate;
      if (filters.toDate) where.departure_time.lte = filters.toDate;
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

    let nextCursor: string | undefined;
    if (trips.length > (filters?.take || 20)) {
      const nextItem = trips.pop();
      nextCursor = nextItem!.id;
    }

    return { items: trips, nextCursor };
  }

  // ============================================
  // SUBORDINATE AGENTS
  // ============================================

  async getSubordinates(tripId: string, userId: string) {
    // Use the PostgreSQL function get_subordinate_agents
    const result = await this.prisma.$queryRaw<{ agent_id: string }[]>`
      SELECT agent_id FROM get_subordinate_agents(${tripId}::uuid, ${userId}::uuid)
    `;
    return result.map((r) => r.agent_id);
  }

  async getSubordinateTree(tripId: string, userId: string): Promise<{ agentId: string; level: number }[]> {
    const permissions = await this.prisma.tripAgentPermission.findMany({
      where: { trip_id: tripId },
      select: { agent_id: true, parent_user_id: true, hierarchy_level: true },
    });

    // Build tree
    const tree: { agentId: string; level: number }[] = [];
    const visited = new Set<string>();

    function traverse(parentId: string, level: number) {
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
}