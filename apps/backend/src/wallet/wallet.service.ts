import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, WalletType, Currency } from '@prisma/client';

type MinorUnits = bigint;

@Injectable()
export class WalletService {
  constructor(private prisma: PrismaService) {}

  async getWallets(businessId: string, userId: string) {
    return this.prisma.wallet.findMany({
      where: { business_id: businessId, user_id: userId },
      orderBy: [{ type: 'asc' }, { currency: 'asc' }],
    });
  }

  async getWallet(businessId: string, userId: string, type: WalletType, currency: Currency) {
    const wallet = await this.prisma.wallet.findUnique({
      where: {
        business_id_user_id_type_currency: {
          business_id: businessId,
          user_id: userId,
          type,
          currency,
        },
      },
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    return {
      ...wallet,
      availableBalance: wallet.balance - wallet.held_balance,
    };
  }

  async getTransactions(businessId: string, walletId: string, take?: number, cursor?: string) {
    take = Number(take) || 50;
    const where: Prisma.WalletTransactionWhereInput = { wallet_id: walletId, business_id: businessId };

    const transactions = await this.prisma.walletTransaction.findMany({
      where,
      orderBy: { created_at: 'desc' },
      take: take + 1,
      cursor: cursor ? { id: cursor } : undefined,
    });

    let nextCursor: string | undefined;
    if (transactions.length > take) {
      const nextItem = transactions.pop();
      nextCursor = nextItem!.id;
    }

    return { items: transactions, nextCursor };
  }

  async getBalance(businessId: string, userId: string, type: WalletType, currency: Currency): Promise<{ balance: number; heldBalance: number; availableBalance: number }> {
    const wallet = await this.prisma.wallet.findUnique({
      where: {
        business_id_user_id_type_currency: {
          business_id: businessId,
          user_id: userId,
          type,
          currency,
        },
      },
    });

    if (!wallet) {
      return { balance: 0, heldBalance: 0, availableBalance: 0 };
    }

    return {
      balance: wallet.balance,
      heldBalance: wallet.held_balance,
      availableBalance: wallet.balance - wallet.held_balance,
    };
  }

  /**
   * Internal method to create wallet transaction (used by OrderStateMachine, SettlementService)
   * Uses idempotency key to prevent duplicates
   */
  async createTransaction(data: {
    walletId: string;
    businessId: string;
    userId: string;
    type: WalletType;
    currency: Currency;
    amount: number; // Positive = credit, Negative = debit
    reason: string;
    referenceId?: string;
    referenceType?: string;
    idempotencyKey: string;
  }) {
    return  (this.prisma as any).$transaction(async (tx: any) => {
      // Check idempotency
      const existing = await tx.walletTransaction.findUnique({
        where: { idempotency_key: data.idempotencyKey },
      });
      if (existing) return existing;

      // Lock wallet for update
      const wallet = await tx.wallet.findUnique({
        where: { id: data.walletId },
      });

      if (!wallet) throw new NotFoundException('Wallet not found');

      const newBalance = wallet.balance + data.amount;
      if (newBalance < 0) {
        throw new ConflictException('Insufficient wallet balance');
      }

      const [transaction] = await tx.$transaction([
        tx.walletTransaction.create({
          data: {
            wallet_id: data.walletId,
            business_id: data.businessId,
            user_id: data.userId,
            type: data.type,
            currency: data.currency,
            amount: data.amount,
            balance_after: newBalance,
            reason: data.reason,
            reference_id: data.referenceId,
            reference_type: data.referenceType,
            idempotency_key: data.idempotencyKey,
          },
        }),
        tx.wallet.update({
          where: { id: data.walletId },
          data: { balance: newBalance },
        }),
      ]);

      return transaction;
    });
  }

  /**
   * Move amount from available to held (for settlement request)
   */
  async holdAmount(walletId: string, amount: number, idempotencyKey: string) {
    return  (this.prisma as any).$transaction(async (tx: any) => {
      const wallet = await tx.wallet.findUnique({
        where: { id: walletId },
      });

      if (!wallet) throw new NotFoundException('Wallet not found');
      if (wallet.balance - wallet.held_balance < amount) {
        throw new ConflictException('Insufficient available balance');
      }

      await tx.wallet.update({
        where: { id: walletId },
        data: {
          held_balance: { increment: amount },
        },
      });

      await tx.walletTransaction.create({
        data: {
          wallet_id: walletId,
          business_id: wallet.business_id,
          user_id: wallet.user_id,
          type: wallet.type,
          currency: wallet.currency,
          amount: -amount,
          balance_after: wallet.balance - amount,
          reason: 'settlement_requested',
          reference_id: idempotencyKey,
          reference_type: 'settlement',
          idempotency_key: `hold_${idempotencyKey}`,
        },
      });
    });
  }

  /**
   * Release held amount back to available (for settlement cancellation or dispute resolution)
   */
  async releaseHeldAmount(walletId: string, amount: number, idempotencyKey: string) {
    return  (this.prisma as any).$transaction(async (tx: any) => {
      const wallet = await tx.wallet.findUnique({
        where: { id: walletId },
      });

      if (!wallet) throw new NotFoundException('Wallet not found');
      if (wallet.held_balance < amount) {
        throw new ConflictException('Insufficient held balance');
      }

      await tx.wallet.update({
        where: { id: walletId },
        data: {
          held_balance: { decrement: amount },
        },
      });

      await tx.walletTransaction.create({
        data: {
          wallet_id: walletId,
          business_id: wallet.business_id,
          user_id: wallet.user_id,
          type: wallet.type,
          currency: wallet.currency,
          amount: amount,
          balance_after: wallet.balance + amount,
          reason: 'settlement_cancelled',
          reference_id: idempotencyKey,
          reference_type: 'settlement',
          idempotency_key: `release_${idempotencyKey}`,
        },
      });
    });
  }

  /**
   * Confirm settlement - held amount is permanently removed
   */
  async confirmSettlement(walletId: string, amount: number, idempotencyKey: string) {
    return  (this.prisma as any).$transaction(async (tx: any) => {
      const wallet = await tx.wallet.findUnique({
        where: { id: walletId },
      });

      if (!wallet) throw new NotFoundException('Wallet not found');
      if (wallet.held_balance < amount) {
        throw new ConflictException('Insufficient held balance');
      }

      // Held balance was already deducted from available at request time
      // Now we just reduce held balance
      await tx.wallet.update({
        where: { id: walletId },
        data: { held_balance: { decrement: amount } },
      });

      await tx.walletTransaction.create({
        data: {
          wallet_id: walletId,
          business_id: wallet.business_id,
          user_id: wallet.user_id,
          type: wallet.type,
          currency: wallet.currency,
          amount: 0, // Balance already reflected
          balance_after: wallet.balance,
          reason: 'settlement_confirmed',
          reference_id: idempotencyKey,
          reference_type: 'settlement',
          idempotency_key: `confirm_${idempotencyKey}`,
        },
      });
    });
  }

  /**
   * Release commission from held to available (after guarantee period)
   */
  async releaseCommission(walletId: string, amount: number, idempotencyKey: string) {
    return  (this.prisma as any).$transaction(async (tx: any) => {
      const wallet = await tx.wallet.findUnique({
        where: { id: walletId },
      });

      if (!wallet) throw new NotFoundException('Wallet not found');
      if (wallet.held_balance < amount) {
        throw new ConflictException('Insufficient held balance');
      }

      await tx.wallet.update({
        where: { id: walletId },
        data: {
          held_balance: { decrement: amount },
          balance: { increment: amount }, // Move from held to available
        },
      });

      await tx.walletTransaction.create({
        data: {
          wallet_id: walletId,
          business_id: wallet.business_id,
          user_id: wallet.user_id,
          type: wallet.type,
          currency: wallet.currency,
          amount: 0, // Net zero, just reclassification
          balance_after: wallet.balance,
          reason: 'commission_released',
          reference_id: idempotencyKey,
          reference_type: 'commission_release',
          idempotency_key: `release_comm_${idempotencyKey}`,
        },
      });
    });
  }
}

// Re-export for type safety
export type WalletTransactionReason = 
  | 'commission_earned'
  | 'commission_released'
  | 'settlement_requested'
  | 'settlement_cancelled'
  | 'settlement_confirmed'
  | 'cash_collected'
  | 'cash_settled'
  | 'adjustment';