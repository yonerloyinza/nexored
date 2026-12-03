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
exports.TripMessagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let TripMessagesService = class TripMessagesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async sendMessage(tripId, senderId, dto) {
        const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        const isDriver = trip.driver_id === senderId;
        const isAssistant = trip.assistant_id === senderId;
        const isAgent = await this.prisma.tripAgentPermission.findFirst({
            where: { trip_id: tripId, agent_id: senderId },
        });
        if (!isDriver && !isAssistant && !isAgent) {
            throw new common_1.ForbiddenException('Not authorized to send messages in this trip');
        }
        if (dto.clientSyncId) {
            const existing = await this.prisma.tripMessage.findUnique({
                where: { client_sync_id: dto.clientSyncId },
            });
            if (existing)
                return existing;
        }
        return this.prisma.tripMessage.create({
            data: {
                trip_id: tripId,
                sender_id: senderId,
                recipient_id: dto.recipientId,
                booking_id: dto.bookingId,
                category: dto.category,
                transport: dto.transport,
                content: dto.content,
                countdown_seconds: dto.countdownSeconds,
                client_sync_id: dto.clientSyncId,
            },
            include: {
                sender: { select: { id: true, full_name: true } },
                recipient: { select: { id: true, full_name: true } },
            },
        });
    }
    async getMessages(tripId, userId, filters) {
        const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        const where = { trip_id: tripId };
        if (filters?.category)
            where.category = filters.category;
        if (filters?.bookingId)
            where.booking_id = filters.bookingId;
        if (filters?.since)
            where.created_at = { gte: filters.since };
        const isDriver = trip.driver_id === userId;
        const isAssistant = trip.assistant_id === userId;
        const isAgent = await this.prisma.tripAgentPermission.findFirst({
            where: { trip_id: tripId, agent_id: userId },
        });
        if (!isDriver && !isAssistant && !isAgent) {
            where.OR = [
                { recipient_id: userId },
                { recipient_id: null, category: 'BROADCAST' },
                { booking: { passenger_user_id: userId } },
            ];
        }
        return this.prisma.tripMessage.findMany({
            where,
            orderBy: { created_at: 'asc' },
            take: filters?.take || 100,
            include: {
                sender: { select: { id: true, full_name: true } },
                recipient: { select: { id: true, full_name: true } },
                booking: { select: { id: true, ticket_code: true, passenger_name: true } },
            },
        });
    }
    async sendTerminalAlert(tripId, senderId, dto) {
        const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        if (trip.driver_id !== senderId && trip.assistant_id !== senderId) {
            throw new common_1.ForbiddenException('Only driver or assistant can send terminal alerts');
        }
        const message = await this.prisma.tripMessage.create({
            data: {
                trip_id: tripId,
                sender_id: senderId,
                category: client_1.MessageCategory.TERMINAL_ALERT,
                transport: dto.transport,
                content: dto.content,
                countdown_seconds: dto.countdownSeconds,
            },
            include: {
                sender: { select: { id: true, full_name: true } },
            },
        });
        const bookings = await this.prisma.booking.findMany({
            where: { trip_id: tripId, status: 'BOARDED' },
            select: { id: true },
        });
        if (bookings.length > 0) {
            await this.prisma.terminalAlertAck.createMany({
                data: bookings.map((b) => ({
                    message_id: message.id,
                    booking_id: b.id,
                    ack_status: 'read',
                    transport: dto.transport,
                })),
                skipDuplicates: true,
            });
        }
        return message;
    }
    async acknowledgeAlert(messageId, bookingId, dto) {
        return this.prisma.terminalAlertAck.upsert({
            where: { message_id_booking_id: { message_id: messageId, booking_id: bookingId } },
            update: {
                ack_status: dto.ackStatus,
                transport: dto.transport,
                responded_at: new Date(),
            },
            create: {
                message_id: messageId,
                booking_id: bookingId,
                ack_status: dto.ackStatus,
                transport: dto.transport,
            },
        });
    }
    async getAlertAcks(messageId) {
        return this.prisma.terminalAlertAck.findMany({
            where: { message_id: messageId },
            include: {
                booking: { select: { id: true, passenger_name: true, passenger_phone: true } },
            },
        });
    }
    async syncBleMessages(tripId, messages) {
        const results = [];
        for (const msg of messages) {
            const existing = await this.prisma.tripMessage.findUnique({
                where: { client_sync_id: msg.clientSyncId },
            });
            if (existing) {
                results.push({ clientSyncId: msg.clientSyncId, status: 'duplicate' });
                continue;
            }
            await this.prisma.tripMessage.create({
                data: {
                    trip_id: tripId,
                    sender_id: msg.senderId,
                    recipient_id: msg.recipientId,
                    booking_id: msg.bookingId,
                    category: msg.category,
                    transport: client_1.MessageTransport.BLE_OFFLINE,
                    content: msg.content,
                    client_sync_id: msg.clientSyncId,
                    created_at: new Date(msg.createdAt),
                },
            });
            results.push({ clientSyncId: msg.clientSyncId, status: 'synced' });
        }
        return results;
    }
    async enableChat(tripId) {
        return { message: 'Chat enabled for trip' };
    }
    async disableChat(tripId) {
        return { message: 'Chat archived for trip' };
    }
};
exports.TripMessagesService = TripMessagesService;
exports.TripMessagesService = TripMessagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TripMessagesService);
//# sourceMappingURL=trip-messages.service.js.map