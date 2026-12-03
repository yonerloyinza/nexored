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
exports.BusinessController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const business_service_1 = require("./business.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const business_scope_guard_1 = require("../common/guards/business-scope.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const decorators_1 = require("../common/decorators");
let BusinessController = class BusinessController {
    constructor(businessService) {
        this.businessService = businessService;
    }
    async getMyBusinesses(userId) {
        return this.businessService.findMyBusinesses(userId);
    }
    async create(userId, idempotencyKey, dto) {
        return this.businessService.create(userId, dto);
    }
    async getById(businessId) {
        return this.businessService.findById(businessId);
    }
    async update(businessId, dto) {
        return this.businessService.update(businessId, dto);
    }
    async getMembers(businessId) {
        return this.businessService.getMembers(businessId);
    }
    async inviteMember(businessId, userId, idempotencyKey, dto) {
        return this.businessService.inviteMember(businessId, userId, dto);
    }
    async updateMember(businessId, userId, targetUserId, dto) {
        return this.businessService.updateMember(businessId, userId, targetUserId, dto);
    }
    async removeMember(businessId, userId, targetUserId) {
        return this.businessService.removeMember(businessId, userId, targetUserId);
    }
};
exports.BusinessController = BusinessController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get my businesses' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BusinessController.prototype, "getMyBusinesses", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new business' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, decorators_1.IdempotencyKey)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], BusinessController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':businessId'),
    (0, common_1.UseGuards)(business_scope_guard_1.BusinessScopeGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Get business by ID' }),
    (0, swagger_1.ApiParam)({ name: 'businessId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BusinessController.prototype, "getById", null);
__decorate([
    (0, common_1.Patch)(':businessId'),
    (0, common_1.UseGuards)(business_scope_guard_1.BusinessScopeGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Update business settings' }),
    (0, swagger_1.ApiParam)({ name: 'businessId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], BusinessController.prototype, "update", null);
__decorate([
    (0, common_1.Get)(':businessId/members'),
    (0, common_1.UseGuards)(business_scope_guard_1.BusinessScopeGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, swagger_1.ApiOperation)({ summary: 'List business members' }),
    (0, swagger_1.ApiParam)({ name: 'businessId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BusinessController.prototype, "getMembers", null);
__decorate([
    (0, common_1.Post)(':businessId/members'),
    (0, common_1.UseGuards)(business_scope_guard_1.BusinessScopeGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Invite a new member' }),
    (0, swagger_1.ApiParam)({ name: 'businessId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED, type: Object }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.IdempotencyKey)()),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", Promise)
], BusinessController.prototype, "inviteMember", null);
__decorate([
    (0, common_1.Patch)(':businessId/members/:userId'),
    (0, common_1.UseGuards)(business_scope_guard_1.BusinessScopeGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Update member role or status' }),
    (0, swagger_1.ApiParam)({ name: 'businessId', type: 'string' }),
    (0, swagger_1.ApiParam)({ name: 'userId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Param)('userId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", Promise)
], BusinessController.prototype, "updateMember", null);
__decorate([
    (0, common_1.Delete)(':businessId/members/:userId'),
    (0, common_1.UseGuards)(business_scope_guard_1.BusinessScopeGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Remove a member' }),
    (0, swagger_1.ApiParam)({ name: 'businessId', type: 'string' }),
    (0, swagger_1.ApiParam)({ name: 'userId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], BusinessController.prototype, "removeMember", null);
exports.BusinessController = BusinessController = __decorate([
    (0, swagger_1.ApiTags)('Business'),
    (0, common_1.Controller)('businesses'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [business_service_1.BusinessService])
], BusinessController);
//# sourceMappingURL=business.controller.js.map