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
exports.SyncService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SyncService = class SyncService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async processBatch(events) {
        const processed = [];
        const rejected = [];
        const sorted = [...events].sort((a, b) => new Date(a.deviceTimestamp).getTime() - new Date(b.deviceTimestamp).getTime());
        for (const event of sorted) {
            try {
                const result = await this.processEvent(event);
                processed.push(result);
            }
            catch (error) {
                rejected.push({ clientSyncId: event.clientSyncId, reason: error.message });
            }
        }
        return { processed, rejected };
    }
    async processEvent(event) {
        const existing = await this.findExistingBySyncId(event.clientSyncId);
        if (existing) {
            return { clientSyncId: event.clientSyncId, status: 'duplicate', serverId: existing.id };
        }
        switch (event.entityType) {
            case 'booking':
                return this.processBookingEvent(event);
            case 'parcel':
                return this.processParcelEvent(event);
            case 'trip_message':
                return this.processTripMessageEvent(event);
            case 'trip_event':
                return this.processTripEventEvent(event);
            case 'gps_ping':
                return this.processGpsPingEvent(event);
            case 'terminal_ack':
                return this.processTerminalAckEvent(event);
            default:
                throw new Error(`Unknown entity type: ${event.entityType}`);
        }
    }
    async findExistingBySyncId(clientSyncId) {
        const booking = await this.prisma.booking.findFirst({
            where: { client_sync_id: clientSyncId },
            select: { id: true },
        });
        if (booking)
            return booking;
        const parcel = await this.prisma.parcel.findFirst({
            where: { client_sync_id: clientSyncId },
            select: { id: true },
        });
        if (parcel)
            return parcel;
        const message = await this.prisma.tripMessage.findFirst({
            where: { client_sync_id: clientSyncId },
            select: { id: true },
        });
        if (message)
            return message;
        return null;
    }
    async processBookingEvent(event) {
        if (event.operation === 'create') {
            const booking = await this.prisma.booking.create({
                data: {
                    ticket_code: event.payload.ticketCode,
                    trip_id: event.payload.tripId,
                    passenger_user_id: event.payload.passengerUserId,
                    sold_by_user_id: event.payload.soldByUserId,
                    passenger_name: event.payload.passengerName,
                    passenger_phone: event.payload.passengerPhone,
                    has_app_installed: event.payload.hasAppInstalled || false,
                    boarding_stop_id: event.payload.boardingStopId,
                    alighting_stop_id: event.payload.alightingStopId,
                    exact_dropoff_note: event.payload.exactDropoffNote,
                    agreed_price: event.payload.agreedPrice,
                    status: event.payload.status || 'RESERVED',
                    client_sync_id: event.clientSyncId,
                    created_at: new Date(event.deviceTimestamp),
                },
            });
            return { clientSyncId: event.clientSyncId, status: 'created', serverId: booking.id };
        }
        if (event.operation === 'update') {
            const booking = await this.prisma.booking.update({
                where: { id: event.entityId },
                data: {
                    status: event.payload.status,
                    amount_collected: event.payload.amountCollected,
                    collected_by_user_id: event.payload.collectedByUserId,
                    boarded_at: event.payload.boardedAt ? new Date(event.payload.boardedAt) : undefined,
                    boarded_lat: event.payload.boardedLat,
                    boarded_lng: event.payload.boardedLng,
                    alighted_at: event.payload.alightedAt ? new Date(event.payload.alightedAt) : undefined,
                },
            });
            return { clientSyncId: event.clientSyncId, status: 'updated', serverId: booking.id };
        }
        throw new Error(`Unsupported operation: ${event.operation} for booking`);
    }
    async processParcelEvent(event) {
        if (event.operation === 'create') {
            const parcel = await this.prisma.parcel.create({
                data: {
                    tracking_code: event.payload.trackingCode,
                    trip_id: event.payload.tripId,
                    sold_by_user_id: event.payload.soldByUserId,
                    sender_name: event.payload.senderName,
                    sender_phone: event.payload.senderPhone,
                    receiver_name: event.payload.receiverName,
                    receiver_phone: event.payload.receiverPhone,
                    delivery_stop_id: event.payload.deliveryStopId,
                    delivery_note: event.payload.deliveryNote,
                    description: event.payload.description,
                    photo_url: event.payload.photoUrl,
                    fee_amount: event.payload.feeAmount,
                    is_paid: event.payload.isPaid || false,
                    status: event.payload.status || 'in_custody',
                    client_sync_id: event.clientSyncId,
                    created_at: new Date(event.deviceTimestamp),
                },
            });
            return { clientSyncId: event.clientSyncId, status: 'created', serverId: parcel.id };
        }
        if (event.operation === 'update') {
            const parcel = await this.prisma.parcel.update({
                where: { id: event.entityId },
                data: {
                    status: event.payload.status,
                    delivered_at: event.payload.deliveredAt ? new Date(event.payload.deliveredAt) : undefined,
                    is_paid: event.payload.isPaid,
                },
            });
            return { clientSyncId: event.clientSyncId, status: 'updated', serverId: parcel.id };
        }
        throw new Error(`Unsupported operation: ${event.operation} for parcel`);
    }
    async processTripMessageEvent(event) {
        const message = await this.prisma.tripMessage.create({
            data: {
                trip_id: event.payload.tripId,
                sender_id: event.payload.senderId,
                recipient_id: event.payload.recipientId,
                booking_id: event.payload.bookingId,
                category: event.payload.category,
                transport: event.payload.transport || 'BLE_OFFLINE',
                content: event.payload.content,
                countdown_seconds: event.payload.countdownSeconds,
                client_sync_id: event.clientSyncId,
                created_at: new Date(event.deviceTimestamp),
            },
        });
        return { clientSyncId: event.clientSyncId, status: 'created', serverId: message.id };
    }
    async processTripEventEvent(event) {
        const tripEvent = await this.prisma.tripEvent.create({
            data: {
                trip_id: event.payload.tripId,
                reported_by: event.payload.reportedBy,
                event_type: event.payload.eventType,
                description: event.payload.description,
                lat: event.payload.lat,
                lng: event.payload.lng,
                created_at: new Date(event.deviceTimestamp),
            },
        });
        return { clientSyncId: event.clientSyncId, status: 'created', serverId: tripEvent.id };
    }
    async processGpsPingEvent(event) {
        await this.prisma.trip.update({
            where: { id: event.payload.tripId },
            data: {
                current_lat: event.payload.lat,
                current_lng: event.payload.lng,
                last_gps_at: new Date(event.deviceTimestamp),
            },
        });
        return { clientSyncId: event.clientSyncId, status: 'processed' };
    }
    async processTerminalAckEvent(event) {
        await this.prisma.terminalAlertAck.upsert({
            where: { message_id_booking_id: { message_id: event.payload.messageId, booking_id: event.payload.bookingId } },
            update: {
                ack_status: event.payload.ackStatus,
                transport: event.payload.transport,
                responded_at: new Date(event.deviceTimestamp),
            },
            create: {
                message_id: event.payload.messageId,
                booking_id: event.payload.bookingId,
                ack_status: event.payload.ackStatus,
                transport: event.payload.transport,
                responded_at: new Date(event.deviceTimestamp),
            },
        });
        return { clientSyncId: event.clientSyncId, status: 'processed' };
    }
    async getSyncStatus(userId) {
        const pendingBookings = await this.prisma.booking.count({
            where: { client_sync_id: { not: null } },
        });
        return {
            pendingCount: pendingBookings,
            lastSyncAt: new Date().toISOString(),
            status: 'ok',
        };
    }
};
exports.SyncService = SyncService;
exports.SyncService = SyncService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SyncService);
//# sourceMappingURL=sync.service.js.map