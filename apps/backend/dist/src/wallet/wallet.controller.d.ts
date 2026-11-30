import { WalletService } from './wallet.service';
import { SettlementService } from './settlement.service';
import { SettlementStatus, SettlementMethod, Role } from '@prisma/client';
export declare class WalletController {
    private walletService;
    private settlementService;
    constructor(walletService: WalletService, settlementService: SettlementService);
    getMyWallets(businessId: string, userId: string): Promise<{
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
    getWallet(businessId: string, userId: string, walletId: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        user_id: string;
        type: import("@prisma/client").$Enums.WalletType;
        currency: import("@prisma/client").$Enums.Currency;
        balance: number;
        held_balance: number;
    } | null>;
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
    requestSettlement(businessId: string, userId: string, idempotencyKey: string, dto: {
        walletId: string;
        amount: number;
        method: SettlementMethod;
        evidenceUrl?: string;
    }): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        status: import("@prisma/client").$Enums.SettlementStatus;
        currency: import("@prisma/client").$Enums.Currency;
        cancelled_at: Date | null;
        wallet_id: string;
        amount: number;
        requester_id: string;
        confirmer_id: string | null;
        method: import("@prisma/client").$Enums.SettlementMethod;
        evidence_url: string | null;
        confirmer_note: string | null;
        requested_at: Date;
        marked_paid_at: Date | null;
        confirmed_at: Date | null;
    }>;
    listSettlements(businessId: string, userId: string, role: Role, status?: SettlementStatus | SettlementStatus[], take?: number, cursor?: string): Promise<{
        items: ({
            wallet: {
                id: string;
                type: import("@prisma/client").$Enums.WalletType;
                currency: import("@prisma/client").$Enums.Currency;
            };
            requester: {
                id: string;
                email: string | null;
                full_name: string;
            };
            confirmer: {
                id: string;
                full_name: string;
            } | null;
        } & {
            id: string;
            created_at: Date;
            updated_at: Date;
            business_id: string;
            status: import("@prisma/client").$Enums.SettlementStatus;
            currency: import("@prisma/client").$Enums.Currency;
            cancelled_at: Date | null;
            wallet_id: string;
            amount: number;
            requester_id: string;
            confirmer_id: string | null;
            method: import("@prisma/client").$Enums.SettlementMethod;
            evidence_url: string | null;
            confirmer_note: string | null;
            requested_at: Date;
            marked_paid_at: Date | null;
            confirmed_at: Date | null;
        })[];
        nextCursor: string | undefined;
    }>;
    getSettlement(businessId: string, userId: string, role: Role, settlementId: string): Promise<{
        wallet: {
            id: string;
            user_id: string;
            type: import("@prisma/client").$Enums.WalletType;
            currency: import("@prisma/client").$Enums.Currency;
        };
        requester: {
            id: string;
            email: string | null;
            phone: string | null;
            full_name: string;
        };
        confirmer: {
            id: string;
            full_name: string;
        } | null;
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        status: import("@prisma/client").$Enums.SettlementStatus;
        currency: import("@prisma/client").$Enums.Currency;
        cancelled_at: Date | null;
        wallet_id: string;
        amount: number;
        requester_id: string;
        confirmer_id: string | null;
        method: import("@prisma/client").$Enums.SettlementMethod;
        evidence_url: string | null;
        confirmer_note: string | null;
        requested_at: Date;
        marked_paid_at: Date | null;
        confirmed_at: Date | null;
    }>;
    markAsPaid(businessId: string, ownerId: string, settlementId: string, dto: {
        evidenceUrl?: string;
    }): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        status: import("@prisma/client").$Enums.SettlementStatus;
        currency: import("@prisma/client").$Enums.Currency;
        cancelled_at: Date | null;
        wallet_id: string;
        amount: number;
        requester_id: string;
        confirmer_id: string | null;
        method: import("@prisma/client").$Enums.SettlementMethod;
        evidence_url: string | null;
        confirmer_note: string | null;
        requested_at: Date;
        marked_paid_at: Date | null;
        confirmed_at: Date | null;
    }>;
    confirmReceipt(businessId: string, userId: string, settlementId: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        status: import("@prisma/client").$Enums.SettlementStatus;
        currency: import("@prisma/client").$Enums.Currency;
        cancelled_at: Date | null;
        wallet_id: string;
        amount: number;
        requester_id: string;
        confirmer_id: string | null;
        method: import("@prisma/client").$Enums.SettlementMethod;
        evidence_url: string | null;
        confirmer_note: string | null;
        requested_at: Date;
        marked_paid_at: Date | null;
        confirmed_at: Date | null;
    }>;
    dispute(businessId: string, userId: string, role: Role, settlementId: string, dto: {
        reason: string;
    }): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        status: import("@prisma/client").$Enums.SettlementStatus;
        currency: import("@prisma/client").$Enums.Currency;
        cancelled_at: Date | null;
        wallet_id: string;
        amount: number;
        requester_id: string;
        confirmer_id: string | null;
        method: import("@prisma/client").$Enums.SettlementMethod;
        evidence_url: string | null;
        confirmer_note: string | null;
        requested_at: Date;
        marked_paid_at: Date | null;
        confirmed_at: Date | null;
    }>;
    cancel(businessId: string, userId: string, settlementId: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        status: import("@prisma/client").$Enums.SettlementStatus;
        currency: import("@prisma/client").$Enums.Currency;
        cancelled_at: Date | null;
        wallet_id: string;
        amount: number;
        requester_id: string;
        confirmer_id: string | null;
        method: import("@prisma/client").$Enums.SettlementMethod;
        evidence_url: string | null;
        confirmer_note: string | null;
        requested_at: Date;
        marked_paid_at: Date | null;
        confirmed_at: Date | null;
    }>;
}
