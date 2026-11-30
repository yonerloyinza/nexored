import { PrismaService } from '../prisma/prisma.service';
import { SettlementStatus, SettlementMethod, Role } from '@prisma/client';
import { WalletService } from './wallet.service';
interface RequestSettlementDto {
    walletId: string;
    amount: number;
    method: SettlementMethod;
    evidenceUrl?: string;
}
export declare class SettlementService {
    private prisma;
    private walletService;
    constructor(prisma: PrismaService, walletService: WalletService);
    requestSettlement(requesterId: string, businessId: string, dto: RequestSettlementDto): Promise<{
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
    getSettlements(businessId: string, requesterId: string, role: Role, filters: {
        status?: SettlementStatus[];
        take?: number;
        cursor?: string;
    }): Promise<{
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
    getSettlementById(businessId: string, settlementId: string, requesterId: string, role: Role): Promise<{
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
    markAsPaid(ownerId: string, businessId: string, settlementId: string, evidenceUrl?: string): Promise<{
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
    confirmReceipt(requesterId: string, businessId: string, settlementId: string): Promise<{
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
    dispute(requesterId: string, businessId: string, settlementId: string, reason: string): Promise<{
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
    cancel(requesterId: string, businessId: string, settlementId: string): Promise<{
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
export {};
