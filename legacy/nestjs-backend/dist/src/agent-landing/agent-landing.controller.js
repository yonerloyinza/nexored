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
exports.AgentLandingController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const agent_landing_service_1 = require("./agent-landing.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const decorators_1 = require("../common/decorators");
let AgentLandingController = class AgentLandingController {
    constructor(service) {
        this.service = service;
    }
    async getPublicLanding(slug) {
        return this.service.getLandingBySlug(slug);
    }
    async createAppointment(slug, dto) {
        return this.service.createAppointment({
            landingSlug: slug,
            customerName: dto.customerName,
            customerPhone: dto.customerPhone,
            customerEmail: dto.customerEmail,
            customerNotes: dto.customerNotes,
            itemId: dto.itemId,
            type: dto.type,
            title: dto.title,
            description: dto.description,
            scheduledAt: new Date(dto.scheduledAt),
            durationMinutes: dto.durationMinutes,
            location: dto.location,
            details: dto.details,
        });
    }
    async getPublicAppointment(appointmentId) {
        return this.service.getPublicAppointment(appointmentId);
    }
    async createLanding(userId, idempotencyKey, dto) {
        return this.service.createLanding(userId, dto);
    }
    async getMyLandings(userId) {
        return this.service.getMyLandings(userId);
    }
    async updateLanding(userId, landingId, dto) {
        return this.service.updateLanding(landingId, userId, dto);
    }
    async deleteLanding(userId, landingId) {
        return this.service.deleteLanding(landingId, userId);
    }
    async promoteItem(userId, landingId, dto) {
        return this.service.promoteItem(landingId, userId, dto);
    }
    async removePromotedItem(userId, landingId, promotedItemId) {
        return this.service.removePromotedItem(landingId, userId, promotedItemId);
    }
    async getAppointments(userId, status, take, cursor) {
        const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
        return this.service.getAppointments(userId, { status: statusArray, take, cursor });
    }
    async getAppointment(userId, appointmentId) {
        return this.service.getAppointmentById(appointmentId, userId);
    }
    async confirmAppointment(userId, appointmentId) {
        return this.service.confirmAppointment(appointmentId, userId);
    }
    async cancelAppointment(userId, appointmentId, dto) {
        return this.service.cancelAppointment(appointmentId, userId, dto.reason);
    }
    async completeAppointment(userId, appointmentId) {
        return this.service.completeAppointment(appointmentId, userId);
    }
};
exports.AgentLandingController = AgentLandingController;
__decorate([
    (0, common_1.Get)('public/:slug'),
    (0, swagger_1.ApiOperation)({ summary: 'Get public agent landing page' }),
    (0, swagger_1.ApiParam)({ name: 'slug', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "getPublicLanding", null);
__decorate([
    (0, common_1.Post)('public/:slug/appointments'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Create appointment from landing page' }),
    (0, swagger_1.ApiParam)({ name: 'slug', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, common_1.Param)('slug')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "createAppointment", null);
__decorate([
    (0, common_1.Get)('public/appointments/:appointmentId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get public appointment details' }),
    (0, swagger_1.ApiParam)({ name: 'appointmentId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('appointmentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "getPublicAppointment", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create agent landing page' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, decorators_1.IdempotencyKey)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "createLanding", null);
__decorate([
    (0, common_1.Get)('me'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get my landing pages' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "getMyLandings", null);
__decorate([
    (0, common_1.Patch)(':landingId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update landing page' }),
    (0, swagger_1.ApiParam)({ name: 'landingId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('landingId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "updateLanding", null);
__decorate([
    (0, common_1.Delete)(':landingId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Delete landing page' }),
    (0, swagger_1.ApiParam)({ name: 'landingId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('landingId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "deleteLanding", null);
__decorate([
    (0, common_1.Post)(':landingId/promote'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Promote an item on landing page' }),
    (0, swagger_1.ApiParam)({ name: 'landingId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('landingId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "promoteItem", null);
__decorate([
    (0, common_1.Delete)(':landingId/promote/:promotedItemId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Remove promoted item' }),
    (0, swagger_1.ApiParam)({ name: 'landingId', type: 'string' }),
    (0, swagger_1.ApiParam)({ name: 'promotedItemId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('landingId')),
    __param(2, (0, common_1.Param)('promotedItemId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "removePromotedItem", null);
__decorate([
    (0, common_1.Get)('appointments'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'OWNER'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get my appointments' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, isArray: true }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('take')),
    __param(3, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Number, String]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "getAppointments", null);
__decorate([
    (0, common_1.Get)('appointments/:appointmentId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'OWNER'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get appointment details' }),
    (0, swagger_1.ApiParam)({ name: 'appointmentId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('appointmentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "getAppointment", null);
__decorate([
    (0, common_1.Post)('appointments/:appointmentId/confirm'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'OWNER'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Confirm appointment' }),
    (0, swagger_1.ApiParam)({ name: 'appointmentId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('appointmentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "confirmAppointment", null);
__decorate([
    (0, common_1.Post)('appointments/:appointmentId/cancel'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'OWNER'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Cancel appointment' }),
    (0, swagger_1.ApiParam)({ name: 'appointmentId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('appointmentId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "cancelAppointment", null);
__decorate([
    (0, common_1.Post)('appointments/:appointmentId/complete'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'OWNER'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Complete appointment' }),
    (0, swagger_1.ApiParam)({ name: 'appointmentId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('appointmentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AgentLandingController.prototype, "completeAppointment", null);
exports.AgentLandingController = AgentLandingController = __decorate([
    (0, swagger_1.ApiTags)('Agent Landing'),
    (0, common_1.Controller)('agent-landings'),
    __metadata("design:paramtypes", [agent_landing_service_1.AgentLandingService])
], AgentLandingController);
//# sourceMappingURL=agent-landing.controller.js.map