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
exports.TerminalAlertsController = exports.TripMessagesController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const trip_messages_service_1 = require("./trip-messages.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const decorators_1 = require("../common/decorators");
const client_1 = require("@prisma/client");
let TripMessagesController = class TripMessagesController {
    constructor(tripMessagesService) {
        this.tripMessagesService = tripMessagesService;
    }
    async sendMessage(tripId, senderId, dto) {
        return this.tripMessagesService.sendMessage(tripId, senderId, dto);
    }
    async getMessages(tripId, userId, category, bookingId, since, take) {
        return this.tripMessagesService.getMessages(tripId, userId, {
            category,
            bookingId,
            since: since ? new Date(since) : undefined,
            take,
        });
    }
    async sendTerminalAlert(tripId, senderId, dto) {
        return this.tripMessagesService.sendTerminalAlert(tripId, senderId, dto);
    }
    async syncBleMessages(tripId, dto) {
        return this.tripMessagesService.syncBleMessages(tripId, dto.messages);
    }
};
exports.TripMessagesController = TripMessagesController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Send trip message (broadcast or direct)' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, common_1.Param)('tripId')),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TripMessagesController.prototype, "sendMessage", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get trip messages (filtered by role)' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    (0, swagger_1.ApiQuery)({ name: 'category', required: false, enum: client_1.MessageCategory }),
    (0, swagger_1.ApiQuery)({ name: 'bookingId', required: false, type: String }),
    (0, swagger_1.ApiQuery)({ name: 'since', required: false, type: String }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Param)('tripId')),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Query)('category')),
    __param(3, (0, common_1.Query)('bookingId')),
    __param(4, (0, common_1.Query)('since')),
    __param(5, (0, common_1.Query)('take')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, Number]),
    __metadata("design:returntype", Promise)
], TripMessagesController.prototype, "getMessages", null);
__decorate([
    (0, common_1.Post)('terminal-alert'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Send terminal departure alert' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED, type: Object }),
    __param(0, (0, common_1.Param)('tripId')),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TripMessagesController.prototype, "sendTerminalAlert", null);
__decorate([
    (0, common_1.Post)('sync'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Sync BLE messages (offline)' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Param)('tripId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TripMessagesController.prototype, "syncBleMessages", null);
exports.TripMessagesController = TripMessagesController = __decorate([
    (0, swagger_1.ApiTags)('Trip Messages'),
    (0, common_1.Controller)('trips/:tripId/messages'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [trip_messages_service_1.TripMessagesService])
], TripMessagesController);
let TerminalAlertsController = class TerminalAlertsController {
    constructor(tripMessagesService) {
        this.tripMessagesService = tripMessagesService;
    }
    async acknowledgeAlert(messageId, dto) {
        return this.tripMessagesService.acknowledgeAlert(messageId, dto.bookingId, {
            ackStatus: dto.ackStatus,
            transport: dto.transport,
        });
    }
    async getAlertAcks(messageId) {
        return this.tripMessagesService.getAlertAcks(messageId);
    }
};
exports.TerminalAlertsController = TerminalAlertsController;
__decorate([
    (0, common_1.Post)(':messageId/ack'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Acknowledge terminal alert' }),
    (0, swagger_1.ApiParam)({ name: 'messageId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Param)('messageId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TerminalAlertsController.prototype, "acknowledgeAlert", null);
__decorate([
    (0, common_1.Get)(':messageId/acks'),
    (0, swagger_1.ApiOperation)({ summary: 'Get alert acknowledgments' }),
    (0, swagger_1.ApiParam)({ name: 'messageId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Param)('messageId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TerminalAlertsController.prototype, "getAlertAcks", null);
exports.TerminalAlertsController = TerminalAlertsController = __decorate([
    (0, common_1.Controller)('terminal-alerts'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [trip_messages_service_1.TripMessagesService])
], TerminalAlertsController);
//# sourceMappingURL=trip-messages.controller.js.map