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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const wallet_service_1 = require("./wallet.service");
const settlement_service_1 = require("./settlement.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const business_scope_guard_1 = require("../common/guards/business-scope.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const decorators_1 = require("../common/decorators");
const client_1 = require("@prisma/client");
let WalletController = class WalletController {
    constructor(walletService, settlementService) {
        this.walletService = walletService;
        this.settlementService = settlementService;
    }
    async getMyWallets(businessId, userId) {
        return this.walletService.getWallets(businessId, userId);
    }
    async getWallet(businessId, userId, walletId) {
        return this.walletService.getWallets(businessId, userId).then((wallets) => wallets.find((w) => w.id === walletId) || null);
    }
    async getTransactions(businessId, walletId, take, cursor) {
        return this.walletService.getTransactions(businessId, walletId, take, cursor);
    }
    async requestSettlement(businessId, userId, idempotencyKey, dto) {
        return this.settlementService.requestSettlement(userId, businessId, dto);
    }
    async listSettlements(businessId, userId, role, status, take, cursor) {
        const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
        return this.settlementService.getSettlements(businessId, userId, role, {
            status: statusArray,
            take,
            cursor,
        });
    }
    async getSettlement(businessId, userId, role, settlementId) {
        return this.settlementService.getSettlementById(businessId, settlementId, userId, role);
    }
    async markAsPaid(businessId, ownerId, settlementId, dto) {
        return this.settlementService.markAsPaid(ownerId, businessId, settlementId, dto.evidenceUrl);
    }
    async confirmReceipt(businessId, userId, settlementId) {
        return this.settlementService.confirmReceipt(userId, businessId, settlementId);
    }
    async dispute(businessId, userId, role, settlementId, dto) {
        if (role === 'OWNER') {
        }
        return this.settlementService.dispute(userId, businessId, settlementId, dto.reason);
    }
    async cancel(businessId, userId, settlementId) {
        return this.settlementService.cancel(userId, businessId, settlementId);
    }
};
exports.WalletController = WalletController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get my wallets for this business' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "getMyWallets", null);
__decorate([
    (0, common_1.Get)(':walletId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get wallet details with balance' }),
    (0, swagger_1.ApiParam)({ name: 'walletId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Param)('walletId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "getWallet", null);
__decorate([
    (0, common_1.Get)(':walletId/transactions'),
    (0, swagger_1.ApiOperation)({ summary: 'Get wallet transaction history' }),
    (0, swagger_1.ApiParam)({ name: 'walletId', type: 'string' }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('walletId')),
    __param(2, (0, common_1.Query)('take')),
    __param(3, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Number, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "getTransactions", null);
__decorate([
    (0, common_1.Post)('settlements'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'COURIER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Request settlement (withdrawal)' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.IdempotencyKey)()),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "requestSettlement", null);
__decorate([
    (0, common_1.Get)('settlements'),
    (0, swagger_1.ApiOperation)({ summary: 'List settlements' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, isArray: true, enum: client_1.SettlementStatus }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.CurrentUserRole)()),
    __param(3, (0, common_1.Query)('status')),
    __param(4, (0, common_1.Query)('take')),
    __param(5, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object, Number, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "listSettlements", null);
__decorate([
    (0, common_1.Get)('settlements/:settlementId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get settlement details' }),
    (0, swagger_1.ApiParam)({ name: 'settlementId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.CurrentUserRole)()),
    __param(3, (0, common_1.Param)('settlementId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "getSettlement", null);
__decorate([
    (0, common_1.Post)('settlements/:settlementId/mark-paid'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Owner marks settlement as paid (Step 1 of dual confirmation)' }),
    (0, swagger_1.ApiParam)({ name: 'settlementId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Param)('settlementId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "markAsPaid", null);
__decorate([
    (0, common_1.Post)('settlements/:settlementId/confirm'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'COURIER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Requester confirms receipt (Step 2 of dual confirmation)' }),
    (0, swagger_1.ApiParam)({ name: 'settlementId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Param)('settlementId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "confirmReceipt", null);
__decorate([
    (0, common_1.Post)('settlements/:settlementId/dispute'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'COURIER', 'OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Dispute a settlement' }),
    (0, swagger_1.ApiParam)({ name: 'settlementId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.CurrentUserRole)()),
    __param(3, (0, common_1.Param)('settlementId')),
    __param(4, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "dispute", null);
__decorate([
    (0, common_1.Post)('settlements/:settlementId/cancel'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'COURIER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Cancel a requested settlement' }),
    (0, swagger_1.ApiParam)({ name: 'settlementId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Param)('settlementId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "cancel", null);
exports.WalletController = WalletController = __decorate([
    (0, swagger_1.ApiTags)('Wallet'),
    (0, common_1.Controller)('businesses/:businessId/wallets'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, business_scope_guard_1.BusinessScopeGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [wallet_service_1.WalletService,
        settlement_service_1.SettlementService])
], WalletController);
//# sourceMappingURL=wallet.controller.js.map