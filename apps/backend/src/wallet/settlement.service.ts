import { Injectable, NotFoundException, ForbiddenException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, SettlementStatus, SettlementMethod, Role, WalletType } from '@prisma/client';
import { WalletService } from './wallet.service';

interface RequestSettlementDto {
  walletId: string;
  amount: number;
  method: SettlementMethod;
  evidenceUrl?: string;
}

@Injectable()
export class SettlementService {
  constructor(
    private prisma: PrismaService,
    private walletService: WalletService,
  ) {}

  async requestSettlement(requesterId: string, businessId: string, dto: RequestSettlementDto) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Validate wallet ownership
      const wallet = await tx.wallet.findUnique({ where: { id: dto.walletId } });
      if (!wallet) throw new NotFoundException('Wallet not found');
      if (wallet.business_id !== businessId) throw new ForbiddenException('Wallet not in this business');
      if (wallet.user_id !== requesterId) throw new ForbiddenException('Not your wallet');
      if (wallet.type !== WalletType.COMMISSION && wallet.type !== WalletType.CASH) {
        throw new BadRequestException('Invalid wallet type for settlement');
      }

      // 2. Check available balance (balance - held_balance)
      const availableBalance = wallet.balance - wallet.held_balance;
      if (availableBalance < dto.amount) {
        throw new ConflictException('Insufficient available balance');
      }

      // 3. Hold the amount
      await this.walletService.holdAmount(dto.walletId, dto.amount, `settle_req_${Date.now()}`);

      // 4. Create settlement record
      const settlement = await tx.settlement.create({
        data: {
          business_id: businessId,
          requester_id: requesterId,
          wallet_id: dto.walletId,
          amount: dto.amount,
          currency: wallet.currency,
          method: dto.method,
          status: SettlementStatus.REQUESTED,
          evidence_url: dto.evidenceUrl,
        },
      });

      // 5. Update wallet transaction with settlement reference
      await tx.walletTransaction.updateMany({
        where: { idempotency_key: `hold_settle_req_${Date.now()}` },
        data: { reference_id: settlement.id },
      });

      // 6. Log security event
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

  async getSettlements(businessId: string, requesterId: string, role: Role, filters: {
    status?: SettlementStatus[];
    take?: number;
    cursor?: string;
  }) {
    const where: Prisma.SettlementWhereInput = { business_id: businessId };

    // Non-owners only see their own settlements
    if (role !== Role.OWNER) {
      where.requester_id = requesterId;
    }

    if (filters.status?.length) where.status = { in: filters.status };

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

    let nextCursor: string | undefined;
    if (settlements.length > (filters.take || 20)) {
      const nextItem = settlements.pop();
      nextCursor = nextItem!.id;
    }

    return { items: settlements, nextCursor };
  }

  async getSettlementById(businessId: string, settlementId: string, requesterId: string, role: Role) {
    const settlement = await this.prisma.settlement.findFirst({
      where: {
        id: settlementId,
        business_id: businessId,
        ...(role !== Role.OWNER ? { requester_id: requesterId } : {}),
      },
      include: {
        requester: { select: { id: true, full_name: true, email: true, phone: true } },
        confirmer: { select: { id: true, full_name: true } },
        wallet: { select: { id: true, type: true, currency: true, user_id: true } },
      },
    });

    if (!settlement) throw new NotFoundException('Settlement not found');
    return settlement;
  }

  // ============================================
  // DUAL CONFIRMATION FLOW
  // ============================================

  /**
   * Step 1: Owner marks settlement as paid (provides evidence of transfer)
   */
  async markAsPaid(ownerId: string, businessId: string, settlementId: string, evidenceUrl?: string) {
    return this.prisma.$transaction(async (tx) => {
      const settlement = await tx.settlement.findUnique({ where: { id: settlementId } });
      if (!settlement) throw new NotFoundException('Settlement not found');
      if (settlement.business_id !== businessId) throw new ForbiddenException('Not your business');
      if (settlement.status !== SettlementStatus.REQUESTED) {
        throw new ConflictException(`Settlement is not in REQUESTED status (current: ${settlement.status})`);
      }

      // Verify owner
      const ownerMember = await tx.businessMember.findUnique({
        where: { business_id_user_id: { business_id: businessId, user_id: ownerId } },
      });
      if (!ownerMember || ownerMember.role !== Role.OWNER) {
        throw new ForbiddenException('Only owners can mark settlements as paid');
      }

      const updated = await tx.settlement.update({
        where: { id: settlementId },
        data: {
          status: SettlementStatus.MARKED_PAID,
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

  /**
   * Step 2: Requester confirms receipt (DUAL CONFIRMATION)
   */
  async confirmReceipt(requesterId: string, businessId: string, settlementId: string) {
    return this.prisma.$transaction(async (tx) => {
      const settlement = await tx.settlement.findUnique({ where: { id: settlementId } });
      if (!settlement) throw new NotFoundException('Settlement not found');
      if (settlement.business_id !== businessId) throw new ForbiddenException('Not your business');
      if (settlement.requester_id !== requesterId) throw new ForbiddenException('Not your settlement');
      if (settlement.status !== SettlementStatus.MARKED_PAID) {
        throw new ConflictException(`Settlement not marked as paid yet (current: ${settlement.status})`);
      }

      // Confirm settlement - release held balance permanently
      await this.walletService.confirmSettlement(settlement.wallet_id, settlement.amount, `settle_conf_${settlementId}`);

      const updated = await tx.settlement.update({
        where: { id: settlementId },
        data: {
          status: SettlementStatus.CONFIRMED,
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

  /**
   * Dispute settlement (by owner or requester)
   */
  async dispute(requesterId: string, businessId: string, settlementId: string, reason: string) {
    return this.prisma.$transaction(async (tx) => {
      const settlement = await tx.settlement.findUnique({ where: { id: settlementId } });
      if (!settlement) throw new NotFoundException('Settlement not found');
      if (settlement.business_id !== businessId) throw new ForbiddenException('Not your business');
      if (settlement.requester_id !== requesterId) throw new ForbiddenException('Not your settlement');
      if (![SettlementStatus.REQUESTED, SettlementStatus.MARKED_PAID].includes(settlement.status as any)) {
        throw new ConflictException(`Cannot dispute settlement in ${settlement.status} status`);
      }

      // Release held amount back to available
      await this.walletService.releaseHeldAmount(settlement.wallet_id, settlement.amount, `settle_dispute_${settlementId}`);

      const updated = await tx.settlement.update({
        where: { id: settlementId },
        data: {
          status: SettlementStatus.DISPUTED,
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

  /**
   * Cancel settlement (by requester, only if REQUESTED)
   */
  async cancel(requesterId: string, businessId: string, settlementId: string) {
    return this.prisma.$transaction(async (tx) => {
      const settlement = await tx.settlement.findUnique({ where: { id: settlementId } });
      if (!settlement) throw new NotFoundException('Settlement not found');
      if (settlement.business_id !== businessId) throw new ForbiddenException('Not your business');
      if (settlement.requester_id !== requesterId) throw new ForbiddenException('Not your settlement');
      if (settlement.status !== SettlementStatus.REQUESTED) {
        throw new ConflictException(`Can only cancel REQUESTED settlements (current: ${settlement.status})`);
      }

      // Release held amount
      await this.walletService.releaseHeldAmount(settlement.wallet_id, settlement.amount, `settle_cancel_${settlementId}`);

      const updated = await tx.settlement.update({
        where: { id: settlementId },
        data: {
          status: SettlementStatus.CANCELLED,
          cancelled_at: new Date(),
        },
      });

      return updated;
    });
  }
}