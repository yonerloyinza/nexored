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
exports.ChatService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ChatService = class ChatService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getThreadByOrder(businessId, orderId, userId, userRole) {
        const thread = await this.prisma.chatThread.findUnique({
            where: { order_id: orderId },
            include: {
                participants: true,
                messages: { orderBy: { created_at: 'desc' }, take: 50 },
            },
        });
        if (!thread)
            throw new common_1.NotFoundException('Chat thread not found');
        if (thread.business_id !== businessId)
            throw new common_1.ForbiddenException('Not your business');
        const isParticipant = thread.participants.some((p) => p.user_id === userId);
        if (!isParticipant && userRole !== 'BUSINESS') {
            throw new common_1.ForbiddenException('Not a participant in this chat');
        }
        return thread;
    }
    async getThread(businessId, threadId, userId, userRole) {
        const thread = await this.prisma.chatThread.findUnique({
            where: { id: threadId },
            include: { participants: true },
        });
        if (!thread)
            throw new common_1.NotFoundException('Chat thread not found');
        if (thread.business_id !== businessId)
            throw new common_1.ForbiddenException('Not your business');
        const isParticipant = thread.participants.some((p) => p.user_id === userId);
        if (!isParticipant && userRole !== 'BUSINESS') {
            throw new common_1.ForbiddenException('Not a participant in this chat');
        }
        return thread;
    }
    async getMessages(businessId, threadId, userId, userRole, take, cursor) {
        take = Number(take) || 50;
        const thread = await this.getThread(businessId, threadId, userId, userRole);
        const where = { thread_id: threadId };
        const messages = await this.prisma.chatMessage.findMany({
            where,
            orderBy: { created_at: 'desc' },
            take: take + 1,
            cursor: cursor ? { id: cursor } : undefined,
        });
        let nextCursor;
        if (messages.length > take) {
            const nextItem = messages.pop();
            nextCursor = nextItem.id;
        }
        return { items: messages.reverse(), nextCursor };
    }
    async sendMessage(businessId, threadId, senderId, senderRole, content, mediaUrl, mediaType) {
        const thread = await this.getThread(businessId, threadId, senderId, senderRole);
        const message = await this.prisma.chatMessage.create({
            data: {
                thread_id: threadId,
                sender_id: senderId,
                content,
                media_url: mediaUrl,
                media_type: mediaType,
            },
        });
        await this.prisma.chatThread.update({
            where: { id: threadId },
            data: { updated_at: new Date() },
        });
        return message;
    }
    async markAsRead(businessId, threadId, userId) {
        await this.prisma.chatParticipant.update({
            where: { thread_id_user_id: { thread_id: threadId, user_id: userId } },
            data: { last_read_at: new Date() },
        });
    }
    async createBroadcast(businessId, senderId, title, content, mediaUrl) {
        const member = await this.prisma.businessMember.findUnique({
            where: { business_id_user_id: { business_id: businessId, user_id: senderId } },
        });
        if (!member || member.role !== 'OWNER') {
            throw new common_1.ForbiddenException('Only owners can send broadcasts');
        }
        return this.prisma.broadcastMessage.create({
            data: { business_id: businessId, sender_id: senderId, title, content, media_url: mediaUrl },
        });
    }
    async getBroadcasts(businessId, take, cursor) {
        take = Number(take) || 20;
        const where = { business_id: businessId };
        const broadcasts = await this.prisma.broadcastMessage.findMany({
            where,
            orderBy: { sent_at: 'desc' },
            take: take + 1,
            cursor: cursor ? { id: cursor } : undefined,
            include: { sender: { select: { id: true, full_name: true } } },
        });
        let nextCursor;
        if (broadcasts.length > take) {
            const nextItem = broadcasts.pop();
            nextCursor = nextItem.id;
        }
        return { items: broadcasts, nextCursor };
    }
};
exports.ChatService = ChatService;
exports.ChatService = ChatService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ChatService);
//# sourceMappingURL=chat.service.js.map