import { PrismaService } from '../prisma/prisma.service';
import { WalletType, Currency } from '@prisma/client';
export declare class WalletService {
    private prisma;
    constructor(prisma: PrismaService);
    getWallets(businessId: string, userId: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        user_id: string;
        type: import("@prisma/client").$Enums.WalletType;
        currency: import("@prisma/client").$Enums.Currency;
        balance: number;
        held_balance: number;
    }[]>;
    getWallet(businessId: string, userId: string, type: WalletType, currency: Currency): Promise<{
        availableBalance: number;
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        user_id: string;
        type: import("@prisma/client").$Enums.WalletType;
        currency: import("@prisma/client").$Enums.Currency;
        balance: number;
        held_balance: number;
    }>;
    getTransactions(businessId: string, walletId: string, take?: number, cursor?: string): Promise<{
        items: {
            id: string;
            created_at: Date;
            business_id: string;
            user_id: string;
            type: import("@prisma/client").$Enums.WalletType;
            currency: import("@prisma/client").$Enums.Currency;
            reason: string;
            reference_id: string | null;
            wallet_id: string;
            amount: number;
            balance_after: number;
            reference_type: string | null;
            idempotency_key: string;
        }[];
        nextCursor: string | undefined;
    }>;
    getBalance(businessId: string, userId: string, type: WalletType, currency: Currency): Promise<{
        balance: number;
        heldBalance: number;
        availableBalance: number;
    }>;
    createTransaction(data: {
        walletId: string;
        businessId: string;
        userId: string;
        type: WalletType;
        currency: Currency;
        amount: number;
        reason: string;
        referenceId?: string;
        referenceType?: string;
        idempotencyKey: string;
    }): Promise<any>;
    holdAmount(walletId: string, amount: number, idempotencyKey: string): Promise<any>;
    releaseHeldAmount(walletId: string, amount: number, idempotencyKey: string): Promise<any>;
    confirmSettlement(walletId: string, amount: number, idempotencyKey: string): Promise<any>;
    releaseCommission(walletId: string, amount: number, idempotencyKey: string): Promise<any>;
}
export type WalletTransactionReason = 'commission_earned' | 'commission_released' | 'settlement_requested' | 'settlement_cancelled' | 'settlement_confirmed' | 'cash_collected' | 'cash_settled' | 'adjustment';
