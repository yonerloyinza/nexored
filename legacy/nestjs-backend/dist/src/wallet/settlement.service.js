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
exports.SettlementService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const wallet_service_1 = require("./wallet.service");
let SettlementService = class SettlementService {
    constructor(prisma, walletService) {
        this.prisma = prisma;
        this.walletService = walletService;
    }
    async requestSettlement(requesterId, businessId, dto) {
        return this.prisma.$transaction(async (tx) => {
            const wallet = await tx.wallet.findUnique({ where: { id: dto.walletId } });
            if (!wallet)
                throw new common_1.NotFoundException('Wallet not found');
            if (wallet.business_id !== businessId)
                throw new common_1.ForbiddenException('Wallet not in this business');
            if (wallet.user_id !== requesterId)
                throw new common_1.ForbiddenException('Not your wallet');
            if (wallet.type !== client_1.WalletType.COMMISSION && wallet.type !== client_1.WalletType.CASH) {
                throw new common_1.BadRequestException('Invalid wallet type for settlement');
            }
            const availableBalance = wallet.balance - wallet.held_balance;
            if (availableBalance < dto.amount) {
                throw new common_1.ConflictException('Insufficient available balance');
            }
            await this.walletService.holdAmount(dto.walletId, dto.amount, `settle_req_${Date.now()}`);
            const settlement = await tx.settlement.create({
                data: {
                    business_id: businessId,
                    requester_id: requesterId,
                    wallet_id: dto.walletId,
                    amount: dto.amount,
                    currency: wallet.currency,
                    method: dto.method,
                    status: client_1.SettlementStatus.REQUESTED,
                    evidence_url: dto.evidenceUrl,
                },
            });
            await tx.walletTransaction.updateMany({
                where: { idempotency_key: `hold_settle_req_${Date.now()}` },
                data: { reference_id: settlement.id },
            });
            await tx.securityEvent.create({
                data: {
                    business_id: businessId,
                    user_id: requesterId,
                    event_type: 'settlement_requested',
                    severity: 'info',
                    description: `Settlement requested: ${dto.amount} ${wallet.currency}`,
                    metadata: { settlementId: settlement.id, walletId: dto.walletId },
                },
            });
            return settlement;
        });
    }
    async getSettlements(businessId, requesterId, role, filters) {
        const where = { business_id: businessId };
        if (role !== client_1.Role.OWNER) {
            where.requester_id = requesterId;
        }
        if (filters.status?.length)
            where.status = { in: filters.status };
        const settlements = await this.prisma.settlement.findMany({
            where,
            orderBy: { requested_at: 'desc' },
            take: (filters.take || 20) + 1,
            cursor: filters.cursor ? { id: filters.cursor } : undefined,
            include: {
                requester: { select: { id: true, full_name: true, email: true } },
                confirmer: { select: { id: true, full_name: true } },
                wallet: { select: { id: true, type: true, currency: true } },
            },
        });
        let nextCursor;
        if (settlements.length > (filters.take || 20)) {
            const nextItem = settlements.pop();
            nextCursor = nextItem.id;
        }
        return { items: settlements, nextCursor };
    }
    async getSettlementById(businessId, settlementId, requesterId, role) {
        const settlement = await this.prisma.settlement.findFirst({
            where: {
                id: settlementId,
                business_id: businessId,
                ...(role !== client_1.Role.OWNER ? { requester_id: requesterId } : {}),
            },
            include: {
                requester: { select: { id: true, full_name: true, email: true, phone: true } },
                confirmer: { select: { id: true, full_name: true } },
                wallet: { select: { id: true, type: true, currency: true, user_id: true } },
            },
        });
        if (!settlement)
            throw new common_1.NotFoundException('Settlement not found');
        return settlement;
    }
    async markAsPaid(ownerId, businessId, settlementId, evidenceUrl) {
        return this.prisma.$transaction(async (tx) => {
            const settlement = await tx.settlement.findUnique({ where: { id: settlementId } });
            if (!settlement)
                throw new common_1.NotFoundException('Settlement not found');
            if (settlement.business_id !== businessId)
                throw new common_1.ForbiddenException('Not your business');
            if (settlement.status !== client_1.SettlementStatus.REQUESTED) {
                throw new common_1.ConflictException(`Settlement is not in REQUESTED status (current: ${settlement.status})`);
            }
            const ownerMember = await tx.businessMember.findUnique({
                where: { business_id_user_id: { business_id: businessId, user_id: ownerId } },
            });
            if (!ownerMember || ownerMember.role !== client_1.Role.OWNER) {
                throw new common_1.ForbiddenException('Only owners can mark settlements as paid');
            }
            const updated = await tx.settlement.update({
                where: { id: settlementId },
                data: {
                    status: client_1.SettlementStatus.MARKED_PAID,
                    marked_paid_at: new Date(),
                    confirmer_id: ownerId,
                    evidence_url: evidenceUrl || settlement.evidence_url,
                },
            });
            await tx.securityEvent.create({
                data: {
                    business_id: businessId,
                    user_id: ownerId,
                    event_type: 'settlement_marked_paid',
                    severity: 'info',
                    description: `Owner marked settlement as paid: ${settlement.amount} ${settlement.currency}`,
                    metadata: { settlementId },
                },
            });
            return updated;
        });
    }
    async confirmReceipt(requesterId, businessId, settlementId) {
        return this.prisma.$transaction(async (tx) => {
            const settlement = await tx.settlement.findUnique({ where: { id: settlementId } });
            if (!settlement)
                throw new common_1.NotFoundException('Settlement not found');
            if (settlement.business_id !== businessId)
                throw new common_1.ForbiddenException('Not your business');
            if (settlement.requester_id !== requesterId)
                throw new common_1.ForbiddenException('Not your settlement');
            if (settlement.status !== client_1.SettlementStatus.MARKED_PAID) {
                throw new common_1.ConflictException(`Settlement not marked as paid yet (current: ${settlement.status})`);
            }
            await this.walletService.confirmSettlement(settlement.wallet_id, settlement.amount, `settle_conf_${settlementId}`);
            const updated = await tx.settlement.update({
                where: { id: settlementId },
                data: {
                    status: client_1.SettlementStatus.CONFIRMED,
                    confirmed_at: new Date(),
                },
            });
            await tx.securityEvent.create({
                data: {
                    business_id: businessId,
                    user_id: requesterId,
                    event_type: 'settlement_confirmed',
                    severity: 'info',
                    description: `Requester confirmed settlement receipt: ${settlement.amount} ${settlement.currency}`,
                    metadata: { settlementId },
                },
            });
            return updated;
        });
    }
    async dispute(requesterId, businessId, settlementId, reason) {
        return this.prisma.$transaction(async (tx) => {
            const settlement = await tx.settlement.findUnique({ where: { id: settlementId } });
            if (!settlement)
                throw new common_1.NotFoundException('Settlement not found');
            if (settlement.business_id !== businessId)
                throw new common_1.ForbiddenException('Not your business');
            if (settlement.requester_id !== requesterId)
                throw new common_1.ForbiddenException('Not your settlement');
            if (![client_1.SettlementStatus.REQUESTED, client_1.SettlementStatus.MARKED_PAID].includes(settlement.status)) {
                throw new common_1.ConflictException(`Cannot dispute settlement in ${settlement.status} status`);
            }
            await this.walletService.releaseHeldAmount(settlement.wallet_id, settlement.amount, `settle_dispute_${settlementId}`);
            const updated = await tx.settlement.update({
                where: { id: settlementId },
                data: {
                    status: client_1.SettlementStatus.DISPUTED,
                    confirmer_note: reason,
                },
            });
            await tx.securityEvent.create({
                data: {
                    business_id: businessId,
                    user_id: requesterId,
                    event_type: 'settlement_disputed',
                    severity: 'warning',
                    description: `Settlement disputed: ${reason}`,
                    metadata: { settlementId, amount: settlement.amount },
                },
            });
            return updated;
        });
    }
    async cancel(requesterId, businessId, settlementId) {
        return this.prisma.$transaction(async (tx) => {
            const settlement = await tx.settlement.findUnique({ where: { id: settlementId } });
            if (!settlement)
                throw new common_1.NotFoundException('Settlement not found');
            if (settlement.business_id !== businessId)
                throw new common_1.ForbiddenException('Not your business');
            if (settlement.requester_id !== requesterId)
                throw new common_1.ForbiddenException('Not your settlement');
            if (settlement.status !== client_1.SettlementStatus.REQUESTED) {
                throw new common_1.ConflictException(`Can only cancel REQUESTED settlements (current: ${settlement.status})`);
            }
            await this.walletService.releaseHeldAmount(settlement.wallet_id, settlement.amount, `settle_cancel_${settlementId}`);
            const updated = await tx.settlement.update({
                where: { id: settlementId },
                data: {
                    status: client_1.SettlementStatus.CANCELLED,
                    cancelled_at: new Date(),
                },
            });
            return updated;
        });
    }
};
exports.SettlementService = SettlementService;
exports.SettlementService = SettlementService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        wallet_service_1.WalletService])
], SettlementService);
//# sourceMappingURL=settlement.service.js.map