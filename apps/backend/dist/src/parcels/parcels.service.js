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
exports.ParcelsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ParcelsService = class ParcelsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(tripId, soldByUserId, dto) {
        const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        if (dto.clientSyncId) {
            const existing = await this.prisma.parcel.findUnique({
                where: { client_sync_id: dto.clientSyncId },
            });
            if (existing)
                return existing;
        }
        const trackingCode = this.generateTrackingCode();
        return this.prisma.parcel.create({
            data: {
                tracking_code: trackingCode,
                trip_id: tripId,
                sold_by_user_id: soldByUserId,
                sender_name: dto.senderName,
                sender_phone: dto.senderPhone,
                receiver_name: dto.receiverName,
                receiver_phone: dto.receiverPhone,
                delivery_stop_id: dto.deliveryStopId,
                delivery_note: dto.deliveryNote,
                description: dto.description,
                photo_url: dto.photoUrl,
                fee_amount: dto.feeAmount,
                is_paid: dto.isPaid || false,
                status: 'in_custody',
                client_sync_id: dto.clientSyncId,
            },
            include: {
                trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true } },
                sold_by: { select: { id: true, full_name: true } },
                delivery_stop: { select: { id: true, stop_name: true } },
            },
        });
    }
    async findById(parcelId) {
        const parcel = await this.prisma.parcel.findUnique({
            where: { id: parcelId },
            include: {
                trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true, status: true, driver_id: true } },
                sold_by: { select: { id: true, full_name: true, phone: true } },
                delivery_stop: { select: { id: true, stop_name: true } },
                commission_entries: true,
            },
        });
        if (!parcel)
            throw new common_1.NotFoundException('Parcel not found');
        return parcel;
    }
    async findByTrackingCode(trackingCode) {
        const parcel = await this.prisma.parcel.findUnique({
            where: { tracking_code: trackingCode },
            include: {
                trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true, status: true } },
                delivery_stop: { select: { id: true, stop_name: true } },
            },
        });
        if (!parcel)
            throw new common_1.NotFoundException('Parcel not found');
        return parcel;
    }
    async findMany(filters) {
        const where = {};
        if (filters.tripId)
            where.trip_id = filters.tripId;
        if (filters.soldByUserId)
            where.sold_by_user_id = filters.soldByUserId;
        if (filters.status?.length)
            where.status = { in: filters.status };
        const parcels = await this.prisma.parcel.findMany({
            where,
            orderBy: { created_at: 'desc' },
            take: (filters.take || 20) + 1,
            cursor: filters.cursor ? { id: filters.cursor } : undefined,
            include: {
                trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true } },
                sold_by: { select: { id: true, full_name: true } },
                delivery_stop: { select: { id: true, stop_name: true } },
            },
        });
        let nextCursor;
        if (parcels.length > (filters.take || 20)) {
            const nextItem = parcels.pop();
            nextCursor = nextItem.id;
        }
        return { items: parcels, nextCursor };
    }
    async markDelivered(parcelId, userId, dto) {
        const parcel = await this.findById(parcelId);
        if (parcel.status === 'delivered') {
            throw new common_1.ConflictException('Parcel already delivered');
        }
        return this.prisma.parcel.update({
            where: { id: parcelId },
            data: {
                status: 'delivered',
                delivered_at: dto?.deliveredAt ? new Date(dto.deliveredAt) : new Date(),
            },
        });
    }
    async markPaid(parcelId, userId) {
        const parcel = await this.findById(parcelId);
        if (parcel.is_paid) {
            throw new common_1.ConflictException('Parcel already paid');
        }
        return this.prisma.parcel.update({
            where: { id: parcelId },
            data: { is_paid: true },
        });
    }
    async transfer(parcelId, userId, rescueTripId) {
        const parcel = await this.findById(parcelId);
        if (parcel.status === 'delivered') {
            throw new common_1.ConflictException('Cannot transfer delivered parcel');
        }
        return this.prisma.parcel.update({
            where: { id: parcelId },
            data: {
                trip_id: rescueTripId,
                status: 'transferred',
            },
        });
    }
    generateTrackingCode() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        for (let i = 0; i < 8; i++) {
            code += chars[Math.floor(Math.random() * chars.length)];
        }
        return code;
    }
};
exports.ParcelsService = ParcelsService;
exports.ParcelsService = ParcelsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ParcelsService);
//# sourceMappingURL=parcels.service.js.map