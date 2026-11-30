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
exports.ChatController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const chat_service_1 = require("./chat.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const business_scope_guard_1 = require("../common/guards/business-scope.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const decorators_1 = require("../common/decorators");
const client_1 = require("@prisma/client");
let ChatController = class ChatController {
    constructor(chatService) {
        this.chatService = chatService;
    }
    async getOrderChat(businessId, userId, role, orderId) {
        const participantRole = this.mapRoleToParticipant(role);
        return this.chatService.getThreadByOrder(businessId, orderId, userId, participantRole);
    }
    async getThread(businessId, userId, role, threadId) {
        const participantRole = this.mapRoleToParticipant(role);
        return this.chatService.getThread(businessId, threadId, userId, participantRole);
    }
    async getMessages(businessId, userId, role, threadId, take, cursor) {
        const participantRole = this.mapRoleToParticipant(role);
        return this.chatService.getMessages(businessId, threadId, userId, participantRole, take, cursor);
    }
    async sendMessage(businessId, userId, role, threadId, idempotencyKey, dto) {
        const participantRole = this.mapRoleToParticipant(role);
        return this.chatService.sendMessage(businessId, threadId, userId, participantRole, dto.content, dto.mediaUrl, dto.mediaType);
    }
    async markAsRead(businessId, userId, threadId) {
        await this.chatService.markAsRead(businessId, threadId, userId);
        return { success: true };
    }
    async createBroadcast(businessId, userId, idempotencyKey, dto) {
        return this.chatService.createBroadcast(businessId, userId, dto.title, dto.content, dto.mediaUrl);
    }
    async getBroadcasts(businessId, take, cursor) {
        return this.chatService.getBroadcasts(businessId, take, cursor);
    }
    mapRoleToParticipant(role) {
        switch (role) {
            case 'OWNER':
            case 'CASHIER':
                return 'BUSINESS';
            case 'AGENT':
                return 'AGENT';
            case 'COURIER':
                return 'AGENT';
            default:
                return 'CUSTOMER';
        }
    }
};
exports.ChatController = ChatController;
__decorate([
    (0, common_1.Get)('orders/:orderId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get chat thread for an order' }),
    (0, swagger_1.ApiParam)({ name: 'orderId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.CurrentUserRole)()),
    __param(3, (0, common_1.Param)('orderId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "getOrderChat", null);
__decorate([
    (0, common_1.Get)('threads/:threadId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get chat thread by ID' }),
    (0, swagger_1.ApiParam)({ name: 'threadId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.CurrentUserRole)()),
    __param(3, (0, common_1.Param)('threadId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "getThread", null);
__decorate([
    (0, common_1.Get)('threads/:threadId/messages'),
    (0, swagger_1.ApiOperation)({ summary: 'Get messages for a thread' }),
    (0, swagger_1.ApiParam)({ name: 'threadId', type: 'string' }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.CurrentUserRole)()),
    __param(3, (0, common_1.Param)('threadId')),
    __param(4, (0, common_1.Query)('take')),
    __param(5, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, Number, String]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "getMessages", null);
__decorate([
    (0, common_1.Post)('threads/:threadId/messages'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Send a message' }),
    (0, swagger_1.ApiParam)({ name: 'threadId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.CurrentUserRole)()),
    __param(3, (0, common_1.Param)('threadId')),
    __param(4, (0, decorators_1.IdempotencyKey)()),
    __param(5, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "sendMessage", null);
__decorate([
    (0, common_1.Patch)('threads/:threadId/read'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Mark thread as read' }),
    (0, swagger_1.ApiParam)({ name: 'threadId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Param)('threadId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "markAsRead", null);
__decorate([
    (0, common_1.Post)('broadcast'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Send broadcast message to all agents/couriers' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.IdempotencyKey)()),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "createBroadcast", null);
__decorate([
    (0, common_1.Get)('broadcast'),
    (0, swagger_1.ApiOperation)({ summary: 'Get broadcast messages (for agents/couriers)' }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Query)('take')),
    __param(2, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, String]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "getBroadcasts", null);
exports.ChatController = ChatController = __decorate([
    (0, swagger_1.ApiTags)('Chat'),
    (0, common_1.Controller)('businesses/:businessId/chat'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, business_scope_guard_1.BusinessScopeGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [chat_service_1.ChatService])
], ChatController);
//# sourceMappingURL=chat.controller.js.map