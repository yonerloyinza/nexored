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
exports.CopilotController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const copilot_service_1 = require("./copilot.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const decorators_1 = require("../common/decorators");
let CopilotController = class CopilotController {
    constructor(copilotService) {
        this.copilotService = copilotService;
    }
    async linkAssistant(driverId, tripId, dto) {
        return this.copilotService.linkAssistant(tripId, driverId, dto.assistantId);
    }
    async unlinkAssistant(driverId, tripId) {
        return this.copilotService.unlinkAssistant(tripId, driverId);
    }
    async getPermissions(tripId, assistantId) {
        return this.copilotService.getAssistantPermissions(tripId, assistantId);
    }
    async checkKeyboardLock(tripId, dto) {
        return this.copilotService.checkKeyboardLock(tripId, dto.speed);
    }
};
exports.CopilotController = CopilotController;
__decorate([
    (0, common_1.Post)('trips/:tripId/link'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Link assistant to trip' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], CopilotController.prototype, "linkAssistant", null);
__decorate([
    (0, common_1.Post)('trips/:tripId/unlink'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Unlink assistant from trip' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], CopilotController.prototype, "unlinkAssistant", null);
__decorate([
    (0, common_1.Get)('trips/:tripId/permissions'),
    (0, swagger_1.ApiOperation)({ summary: 'Get assistant permissions' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('tripId')),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], CopilotController.prototype, "getPermissions", null);
__decorate([
    (0, common_1.Post)('trips/:tripId/keyboard-lock'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Check keyboard lock based on speed' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Param)('tripId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CopilotController.prototype, "checkKeyboardLock", null);
exports.CopilotController = CopilotController = __decorate([
    (0, swagger_1.ApiTags)('Copilot'),
    (0, common_1.Controller)('copilot'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [copilot_service_1.CopilotService])
], CopilotController);
//# sourceMappingURL=copilot.controller.js.map