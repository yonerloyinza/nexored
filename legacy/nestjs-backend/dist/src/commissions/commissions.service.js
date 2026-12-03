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
exports.CommissionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CommissionsService = class CommissionsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async calculateCommissions(bookingId) {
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
        if (!booking || booking.status !== 'BOARDED')
            return;
        const trip = booking.trip;
        const soldByAgentId = booking.sold_by_user_id;
        const tripId = trip.id;
        const agentPerm = trip.agent_permissions.find((ap) => ap.agent_id === soldByAgentId);
        if (!agentPerm)
            return;
        const agreedPrice = booking.agreed_price;
        let grossCommission = 0;
        if (agentPerm.comm_type === 'FIXED') {
            grossCommission = agentPerm.comm_value;
        }
        else if (agentPerm.comm_type === 'PERCENTAGE') {
            grossCommission = Math.round(agreedPrice * (agentPerm.comm_value / 100));
        }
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
                    payer_user_id: node.payerId,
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
    async buildHierarchy(tripId, agentId) {
        const permissions = await this.prisma.tripAgentPermission.findMany({
            where: { trip_id: tripId },
        });
        const hierarchy = [];
        const sellingPerm = permissions.find((p) => p.agent_id === agentId);
        if (!sellingPerm)
            return hierarchy;
        let currentAgentId = agentId;
        let currentLevel = sellingPerm.hierarchy_level;
        let cededFromParent = sellingPerm.comm_type === 'FIXED'
            ? sellingPerm.comm_value
            : 0;
        while (currentAgentId && currentLevel >= 1) {
            const perm = permissions.find((p) => p.agent_id === currentAgentId);
            if (!perm)
                break;
            const parentPerm = permissions.find((p) => p.agent_id === perm.parent_user_id);
            const cededToSubagents = perm.comm_value > 0 ? 0 : 0;
            hierarchy.push({
                agentId: currentAgentId,
                payerId: perm.parent_user_id,
                level: currentLevel,
                cededFromParent,
                cededToSubagents,
            });
            const parentAgentId = perm.parent_user_id;
            if (parentAgentId === perm.parent_user_id || !parentPerm)
                break;
            currentAgentId = parentAgentId;
            currentLevel = parentPerm.hierarchy_level;
        }
        return hierarchy;
    }
    async getAgentCommissions(agentId, filters) {
        const where = { beneficiary_user_id: agentId };
        if (filters?.tripId)
            where.trip_id = filters.tripId;
        if (filters?.status)
            where.settlement_status = filters.status;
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
    async getTripCommissions(tripId) {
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
    async getCommissionSummary(agentId) {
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
    async settleCommissions(tripId) {
        await this.prisma.commissionLedger.updateMany({
            where: { trip_id: tripId, settlement_status: 'pending' },
            data: { settlement_status: 'settled', settled_at: new Date() },
        });
        return { message: 'Commissions settled for trip' };
    }
};
exports.CommissionsService = CommissionsService;
exports.CommissionsService = CommissionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CommissionsService);
//# sourceMappingURL=commissions.service.js.map