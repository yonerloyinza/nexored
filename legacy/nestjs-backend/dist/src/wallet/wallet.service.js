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
exports.WalletService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let WalletService = class WalletService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getWallets(businessId, userId) {
        return this.prisma.wallet.findMany({
            where: { business_id: businessId, user_id: userId },
            orderBy: [{ type: 'asc' }, { currency: 'asc' }],
        });
    }
    async getWallet(businessId, userId, type, currency) {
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
            throw new common_1.NotFoundException('Wallet not found');
        }
        return {
            ...wallet,
            availableBalance: wallet.balance - wallet.held_balance,
        };
    }
    async getTransactions(businessId, walletId, take, cursor) {
        take = Number(take) || 50;
        const where = { wallet_id: walletId, business_id: businessId };
        const transactions = await this.prisma.walletTransaction.findMany({
            where,
            orderBy: { created_at: 'desc' },
            take: take + 1,
            cursor: cursor ? { id: cursor } : undefined,
        });
        let nextCursor;
        if (transactions.length > take) {
            const nextItem = transactions.pop();
            nextCursor = nextItem.id;
        }
        return { items: transactions, nextCursor };
    }
    async getBalance(businessId, userId, type, currency) {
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
    async createTransaction(data) {
        return this.prisma.$transaction(async (tx) => {
            const existing = await tx.walletTransaction.findUnique({
                where: { idempotency_key: data.idempotencyKey },
            });
            if (existing)
                return existing;
            const wallet = await tx.wallet.findUnique({
                where: { id: data.walletId },
            });
            if (!wallet)
                throw new common_1.NotFoundException('Wallet not found');
            const newBalance = wallet.balance + data.amount;
            if (newBalance < 0) {
                throw new common_1.ConflictException('Insufficient wallet balance');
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
    async holdAmount(walletId, amount, idempotencyKey) {
        return this.prisma.$transaction(async (tx) => {
            const wallet = await tx.wallet.findUnique({
                where: { id: walletId },
            });
            if (!wallet)
                throw new common_1.NotFoundException('Wallet not found');
            if (wallet.balance - wallet.held_balance < amount) {
                throw new common_1.ConflictException('Insufficient available balance');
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
    async releaseHeldAmount(walletId, amount, idempotencyKey) {
        return this.prisma.$transaction(async (tx) => {
            const wallet = await tx.wallet.findUnique({
                where: { id: walletId },
            });
            if (!wallet)
                throw new common_1.NotFoundException('Wallet not found');
            if (wallet.held_balance < amount) {
                throw new common_1.ConflictException('Insufficient held balance');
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
    async confirmSettlement(walletId, amount, idempotencyKey) {
        return this.prisma.$transaction(async (tx) => {
            const wallet = await tx.wallet.findUnique({
                where: { id: walletId },
            });
            if (!wallet)
                throw new common_1.NotFoundException('Wallet not found');
            if (wallet.held_balance < amount) {
                throw new common_1.ConflictException('Insufficient held balance');
            }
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
                    amount: 0,
                    balance_after: wallet.balance,
                    reason: 'settlement_confirmed',
                    reference_id: idempotencyKey,
                    reference_type: 'settlement',
                    idempotency_key: `confirm_${idempotencyKey}`,
                },
            });
        });
    }
    async releaseCommission(walletId, amount, idempotencyKey) {
        return this.prisma.$transaction(async (tx) => {
            const wallet = await tx.wallet.findUnique({
                where: { id: walletId },
            });
            if (!wallet)
                throw new common_1.NotFoundException('Wallet not found');
            if (wallet.held_balance < amount) {
                throw new common_1.ConflictException('Insufficient held balance');
            }
            await tx.wallet.update({
                where: { id: walletId },
                data: {
                    held_balance: { decrement: amount },
                    balance: { increment: amount },
                },
            });
            await tx.walletTransaction.create({
                data: {
                    wallet_id: walletId,
                    business_id: wallet.business_id,
                    user_id: wallet.user_id,
                    type: wallet.type,
                    currency: wallet.currency,
                    amount: 0,
                    balance_after: wallet.balance,
                    reason: 'commission_released',
                    reference_id: idempotencyKey,
                    reference_type: 'commission_release',
                    idempotency_key: `release_comm_${idempotencyKey}`,
                },
            });
        });
    }
};
exports.WalletService = WalletService;
exports.WalletService = WalletService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], WalletService);
//# sourceMappingURL=wallet.service.js.map