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
exports.ItemsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const items_service_1 = require("./items.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const business_scope_guard_1 = require("../common/guards/business-scope.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const decorators_1 = require("../common/decorators");
const client_1 = require("@prisma/client");
let ItemsController = class ItemsController {
    constructor(itemsService) {
        this.itemsService = itemsService;
    }
    async list(businessId, type, isActive, take, cursor) {
        return this.itemsService.findMany(businessId, { type, isActive, take, cursor });
    }
    async getById(businessId, itemId) {
        return this.itemsService.findById(businessId, itemId);
    }
    async create(businessId, idempotencyKey, dto) {
        return this.itemsService.create(businessId, dto);
    }
    async update(businessId, itemId, dto) {
        return this.itemsService.update(businessId, itemId, dto);
    }
    async delete(businessId, itemId) {
        return this.itemsService.delete(businessId, itemId);
    }
    async adjustStock(businessId, itemId, idempotencyKey, dto) {
        return this.itemsService.adjustStock(businessId, itemId, dto.change, dto.reason, dto.referenceId);
    }
    async getReferralLink(businessId, agentId, itemId) {
        return this.itemsService.getReferralLink(businessId, itemId, agentId);
    }
};
exports.ItemsController = ItemsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List items with filters' }),
    (0, swagger_1.ApiQuery)({ name: 'type', required: false, enum: client_1.ItemType }),
    (0, swagger_1.ApiQuery)({ name: 'isActive', required: false, type: Boolean }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Query)('type')),
    __param(2, (0, common_1.Query)('isActive')),
    __param(3, (0, common_1.Query)('take')),
    __param(4, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Boolean, Number, String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':itemId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get item by ID' }),
    (0, swagger_1.ApiParam)({ name: 'itemId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('itemId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "getById", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new item' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.IdempotencyKey)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':itemId'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Update item' }),
    (0, swagger_1.ApiParam)({ name: 'itemId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('itemId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':itemId'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Delete item (soft delete)' }),
    (0, swagger_1.ApiParam)({ name: 'itemId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('itemId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "delete", null);
__decorate([
    (0, common_1.Post)(':itemId/stock'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Adjust item stock (reservation/release)' }),
    (0, swagger_1.ApiParam)({ name: 'itemId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('itemId')),
    __param(2, (0, decorators_1.IdempotencyKey)()),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "adjustStock", null);
__decorate([
    (0, common_1.Get)(':itemId/referral'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT'),
    (0, swagger_1.ApiOperation)({ summary: 'Generate referral link for agent' }),
    (0, swagger_1.ApiParam)({ name: 'itemId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Param)('itemId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ItemsController.prototype, "getReferralLink", null);
exports.ItemsController = ItemsController = __decorate([
    (0, swagger_1.ApiTags)('Items'),
    (0, common_1.Controller)('businesses/:businessId/items'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, business_scope_guard_1.BusinessScopeGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [items_service_1.ItemsService])
], ItemsController);
//# sourceMappingURL=items.controller.js.map