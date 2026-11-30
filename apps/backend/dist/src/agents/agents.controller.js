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
exports.AgentsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const agents_service_1 = require("./agents.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const decorators_1 = require("../common/decorators");
let AgentsController = class AgentsController {
    constructor(agentsService) {
        this.agentsService = agentsService;
    }
    async createLink(driverId, dto) {
        return this.agentsService.createLink(driverId, dto);
    }
    async getLinks(driverId, agentId, isActive) {
        return this.agentsService.getLinks(driverId, { agentId, isActive });
    }
    async getMyLinks(agentId) {
        return this.agentsService.getAgentLinks(agentId);
    }
    async updateLink(driverId, linkId, dto) {
        return this.agentsService.updateLink(linkId, driverId, dto);
    }
    async deactivateLink(driverId, linkId) {
        return this.agentsService.deactivateLink(linkId, driverId);
    }
    async linkAgentToTrip(driverId, tripId, dto) {
        return this.agentsService.linkAgentToTrip(tripId, driverId, {
            ...dto,
            commType: dto.commType,
        });
    }
    async getTripAgents(tripId) {
        return this.agentsService.getTripAgents(tripId);
    }
    async updateTripAgent(driverId, tripId, permissionId, dto) {
        return this.agentsService.updateTripAgentPermission(permissionId, driverId, dto);
    }
    async removeTripAgent(driverId, tripId, permissionId) {
        return this.agentsService.removeTripAgent(permissionId, driverId);
    }
    async getMyTrips(agentId, status, take, cursor) {
        const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
        return this.agentsService.getAgentTrips(agentId, {
            status: statusArray,
            take,
            cursor,
        });
    }
    async getSubordinates(tripId, userId) {
        return this.agentsService.getSubordinateTree(tripId, userId);
    }
};
exports.AgentsController = AgentsController;
__decorate([
    (0, common_1.Post)('links'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Create agent network link' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "createLink", null);
__decorate([
    (0, common_1.Get)('links'),
    (0, swagger_1.ApiOperation)({ summary: 'Get agent network links (as driver)' }),
    (0, swagger_1.ApiQuery)({ name: 'agentId', required: false, type: String }),
    (0, swagger_1.ApiQuery)({ name: 'isActive', required: false, type: Boolean }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Query)('agentId')),
    __param(2, (0, common_1.Query)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Boolean]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "getLinks", null);
__decorate([
    (0, common_1.Get)('links/me'),
    (0, swagger_1.ApiOperation)({ summary: 'Get my agent links (as agent)' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "getMyLinks", null);
__decorate([
    (0, common_1.Patch)('links/:linkId'),
    (0, swagger_1.ApiOperation)({ summary: 'Update agent link' }),
    (0, swagger_1.ApiParam)({ name: 'linkId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('linkId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "updateLink", null);
__decorate([
    (0, common_1.Delete)('links/:linkId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Deactivate agent link' }),
    (0, swagger_1.ApiParam)({ name: 'linkId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('linkId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "deactivateLink", null);
__decorate([
    (0, common_1.Post)('trips/:tripId/agents'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Link agent to trip' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "linkAgentToTrip", null);
__decorate([
    (0, common_1.Get)('trips/:tripId/agents'),
    (0, swagger_1.ApiOperation)({ summary: 'Get trip agents' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Param)('tripId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "getTripAgents", null);
__decorate([
    (0, common_1.Patch)('trips/:tripId/agents/:permissionId'),
    (0, swagger_1.ApiOperation)({ summary: 'Update trip agent permission' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    (0, swagger_1.ApiParam)({ name: 'permissionId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Param)('permissionId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "updateTripAgent", null);
__decorate([
    (0, common_1.Delete)('trips/:tripId/agents/:permissionId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Remove agent from trip' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    (0, swagger_1.ApiParam)({ name: 'permissionId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Param)('permissionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "removeTripAgent", null);
__decorate([
    (0, common_1.Get)('me/trips'),
    (0, swagger_1.ApiOperation)({ summary: 'Get agent trips (Torre de Control)' }),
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
], AgentsController.prototype, "getMyTrips", null);
__decorate([
    (0, common_1.Get)('trips/:tripId/subordinates/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get subordinate agents' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    (0, swagger_1.ApiParam)({ name: 'userId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('tripId')),
    __param(1, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AgentsController.prototype, "getSubordinates", null);
exports.AgentsController = AgentsController = __decorate([
    (0, swagger_1.ApiTags)('Agents'),
    (0, common_1.Controller)('agents'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [agents_service_1.AgentsService])
], AgentsController);
//# sourceMappingURL=agents.controller.js.map