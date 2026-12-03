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
var ChatGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("../prisma/prisma.service");
const common_1 = require("@nestjs/common");
let ChatGateway = ChatGateway_1 = class ChatGateway {
    constructor(jwtService, configService, prisma) {
        this.jwtService = jwtService;
        this.configService = configService;
        this.prisma = prisma;
        this.logger = new common_1.Logger(ChatGateway_1.name);
        this.userSockets = new Map();
    }
    afterInit(server) {
        this.logger.log('Socket.io gateway initialized');
    }
    async handleConnection(client) {
        try {
            const token = client.handshake.auth?.token || client.handshake.headers?.authorization?.replace('Bearer ', '');
            if (!token) {
                this.logger.warn(`Connection rejected: no token - ${client.id}`);
                client.disconnect();
                return;
            }
            const secret = this.configService.get('JWT_SECRET');
            const payload = this.jwtService.verify(token, { secret });
            const user = await this.prisma.user.findUnique({
                where: { id: payload.sub },
                include: {
                    business_members: {
                        where: { status: 'ACTIVE' },
                        include: { business: true },
                    },
                },
            });
            if (!user || !user.is_active) {
                this.logger.warn(`Connection rejected: user not found or inactive - ${client.id}`);
                client.disconnect();
                return;
            }
            const businessId = client.nsp.name.replace('/business/', '');
            if (!businessId) {
                this.logger.warn(`Connection rejected: no businessId in namespace - ${client.id}`);
                client.disconnect();
                return;
            }
            const membership = user.business_members.find((m) => m.business_id === businessId);
            if (!membership) {
                this.logger.warn(`Connection rejected: not member of business ${businessId} - ${client.id}`);
                client.disconnect();
                return;
            }
            client.userId = user.id;
            client.businessId = businessId;
            client.role = membership.role;
            client.memberships = user.business_members;
            client.join(`business:${businessId}:${membership.role}`);
            client.join(`user:${user.id}`);
            client.join(`business:${businessId}`);
            if (!this.userSockets.has(user.id)) {
                this.userSockets.set(user.id, new Set());
            }
            this.userSockets.get(user.id).add(client.id);
            this.logger.log(`Client connected: ${client.id} (user: ${user.id}, business: ${businessId}, role: ${membership.role})`);
        }
        catch (error) {
            this.logger.error(`Connection error: ${error.message}`);
            client.disconnect();
        }
    }
    handleDisconnect(client) {
        if (client.userId) {
            const sockets = this.userSockets.get(client.userId);
            if (sockets) {
                sockets.delete(client.id);
                if (sockets.size === 0) {
                    this.userSockets.delete(client.userId);
                }
            }
        }
        this.logger.log(`Client disconnected: ${client.id}`);
    }
    async handleSendMessage(client, data) {
        this.server.to(`thread:${data.threadId}`).emit('chat:message', {
            threadId: data.threadId,
            senderId: client.userId,
            senderRole: client.role,
            content: data.content,
            mediaUrl: data.mediaUrl,
            createdAt: new Date(),
        });
    }
    async handleAckScan(client, data) {
        this.server.to(`order:${data.orderId}`).emit('order:scan_acked', {
            orderId: data.orderId,
            scanType: data.scanType,
            ackedBy: client.userId,
            ackedAt: new Date(),
        });
    }
    handleHeartbeat(client) {
        return { pong: true, timestamp: new Date() };
    }
    emitOrderCreated(businessId, data) {
        this.server.to(`business:${businessId}`).emit('order:created', data);
    }
    emitOrderStatusChanged(businessId, data) {
        this.server.to(`business:${businessId}`).emit('order:status_changed', data);
        if (data.orderId) {
            this.server.to(`order:${data.orderId}`).emit('order:status_changed', data);
        }
    }
    emitOrderScan(businessId, data) {
        this.server.to(`business:${businessId}`).emit('order:scan', data);
        if (data.orderId) {
            this.server.to(`order:${data.orderId}`).emit('order:scan', data);
        }
    }
    emitWalletUpdated(businessId, userId, data) {
        this.server.to(`business:${businessId}`).emit('wallet:updated', data);
        this.server.to(`user:${userId}`).emit('wallet:updated', data);
    }
    emitChatMessage(threadId, data) {
        this.server.to(`thread:${threadId}`).emit('chat:message', data);
    }
    emitNotification(userId, data) {
        this.server.to(`user:${userId}`).emit('notification:new', data);
    }
    emitSettlementStatus(businessId, data) {
        this.server.to(`business:${businessId}`).emit('settlement:status', data);
    }
    emitBroadcast(businessId, data) {
        this.server.to(`business:${businessId}`).emit('broadcast:new', data);
    }
    isUserOnline(userId) {
        return this.userSockets.has(userId) && this.userSockets.get(userId).size > 0;
    }
};
exports.ChatGateway = ChatGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], ChatGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('chat:send'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleSendMessage", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('order:ack_scan'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleAckScan", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('presence:heartbeat'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ChatGateway.prototype, "handleHeartbeat", null);
exports.ChatGateway = ChatGateway = ChatGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({
        namespace: '/business/:businessId',
        cors: {
            origin: (process.env.SOCKET_CORS_ORIGIN || 'http://localhost:3001').split(','),
            credentials: true,
        },
    }),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        prisma_service_1.PrismaService])
], ChatGateway);
//# sourceMappingURL=chat.gateway.js.map