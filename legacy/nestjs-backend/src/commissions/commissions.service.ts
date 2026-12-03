import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CommissionsService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // COMMISSION CALCULATION
  // ============================================

  /**
   * Calculate commissions for a boarded booking
   * Cascades from the selling agent up to the driver
   */
  async calculateCommissions(bookingId: string): Promise<void> {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        trip: {
          include: {
            agent_permissions: true,
          },
        },
      },
    });

    if (!booking || booking.status !== 'BOARDED') return;

    const trip = booking.trip;
    const soldByAgentId = booking.sold_by_user_id;
    const tripId = trip.id;

    // Find the agent permission for the selling agent
    const agentPerm = trip.agent_permissions.find((ap) => ap.agent_id === soldByAgentId);
    if (!agentPerm) return; // No commission if no permission

    // Calculate gross commission for this level
    const agreedPrice = booking.agreed_price;
    let grossCommission = 0;

    if (agentPerm.comm_type === 'FIXED') {
      grossCommission = agentPerm.comm_value;
    } else if (agentPerm.comm_type === 'PERCENTAGE') {
      grossCommission = Math.round(agreedPrice * (agentPerm.comm_value / 100));
    }

    // Walk up the hierarchy
    const hierarchy = await this.buildHierarchy(tripId, soldByAgentId);

    let cededTotal = 0;
    for (const node of hierarchy) {
      const nodeGross = node.level === 1 ? grossCommission : node.cededFromParent;
      const nodeCeded = node.cededToSubagents || 0;
      const nodeNet = nodeGross - nodeCeded;

      await this.prisma.commissionLedger.create({
        data: {
          trip_id: tripId,
          booking_id: bookingId,
          payer_user_id: (node as any).payerId,
          beneficiary_user_id: node.agentId,
          hierarchy_level: node.level,
          gross_commission: nodeGross,
          ceded_to_subagents: nodeCeded,
          net_retained: nodeNet,
          settlement_status: 'pending',
        },
      });

      cededTotal += nodeCeded;
    }
  }

  /**
   * Build hierarchy chain from selling agent up to driver
   */
  private async buildHierarchy(tripId: string, agentId: string): Promise<{
    agentId: string;
    payerId: string;
    level: number;
    cededFromParent: number;
    cededToSubagents: number;
  }[]> {
    const permissions = await this.prisma.tripAgentPermission.findMany({
      where: { trip_id: tripId },
    });

    const hierarchy: { agentId: string; payerId: string; level: number; cededFromParent: number; cededToSubagents: number }[] = [];

    // Find the selling agent's permission
    const sellingPerm = permissions.find((p) => p.agent_id === agentId);
    if (!sellingPerm) return hierarchy;

    // Walk up the chain
    let currentAgentId = agentId;
    let currentLevel = sellingPerm.hierarchy_level;
    let cededFromParent = sellingPerm.comm_type === 'FIXED'
      ? sellingPerm.comm_value
      : 0; // Will be calculated per booking

    // Get the booking price
    // (simplified - in production, calculate per booking)

    while (currentAgentId && currentLevel >= 1) {
      const perm = permissions.find((p) => p.agent_id === currentAgentId);
      if (!perm) break;

      const parentPerm = permissions.find((p) => p.agent_id === perm.parent_user_id);
      const cededToSubagents = perm.comm_value > 0 ? 0 : 0; // Simplified

      hierarchy.push({
        agentId: currentAgentId,
        payerId: perm.parent_user_id,
        level: currentLevel,
        cededFromParent,
        cededToSubagents,
      });

      // Move up
      const parentAgentId = perm.parent_user_id;
      if (parentAgentId === perm.parent_user_id || !parentPerm) break;
      currentAgentId = parentAgentId;
      currentLevel = parentPerm.hierarchy_level;
    }

    return hierarchy;
  }

  // ============================================
  // COMMISSION QUERIES
  // ============================================

  async getAgentCommissions(agentId: string, filters?: {
    tripId?: string;
    status?: string;
    take?: number;
  }) {
    const where: Prisma.CommissionLedgerWhereInput = { beneficiary_user_id: agentId };
    if (filters?.tripId) where.trip_id = filters.tripId;
    if (filters?.status) where.settlement_status = filters.status;

    return this.prisma.commissionLedger.findMany({
      where,
      orderBy: { created_at: 'desc' },
      take: filters?.take || 50,
      include: {
        trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true } },
        booking: { select: { id: true, ticket_code: true, passenger_name: true } },
        parcel: { select: { id: true, tracking_code: true, description: true } },
      },
    });
  }

  async getTripCommissions(tripId: string) {
    return this.prisma.commissionLedger.findMany({
      where: { trip_id: tripId },
      include: {
        beneficiary: { select: { id: true, full_name: true } },
        payer: { select: { id: true, full_name: true } },
        booking: { select: { id: true, ticket_code: true, passenger_name: true, agreed_price: true } },
        parcel: { select: { id: true, tracking_code: true, description: true, fee_amount: true } },
      },
      orderBy: { hierarchy_level: 'asc' },
    });
  }

  async getCommissionSummary(agentId: string) {
    const [pending, settled] = await Promise.all([
      this.prisma.commissionLedger.aggregate({
        where: { beneficiary_user_id: agentId, settlement_status: 'pending' },
        _sum: { net_retained: true },
        _count: true,
      }),
      this.prisma.commissionLedger.aggregate({
        where: { beneficiary_user_id: agentId, settlement_status: 'settled' },
        _sum: { net_retained: true },
        _count: true,
      }),
    ]);

    return {
      pending: {
        amount: pending._sum.net_retained || 0,
        count: pending._count,
      },
      settled: {
        amount: settled._sum.net_retained || 0,
        count: settled._count,
      },
      total: (pending._sum.net_retained || 0) + (settled._sum.net_retained || 0),
    };
  }

  async settleCommissions(tripId: string) {
    await this.prisma.commissionLedger.updateMany({
      where: { trip_id: tripId, settlement_status: 'pending' },
      data: { settlement_status: 'settled', settled_at: new Date() },
    });

    return { message: 'Commissions settled for trip' };
  }
}