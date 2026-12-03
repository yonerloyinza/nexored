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
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let BookingsService = class BookingsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(tripId, soldByUserId, dto) {
        const trip = await this.prisma.trip.findUnique({
            where: { id: tripId },
            select: { id: true, total_capacity: true, status: true, base_price: true },
        });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        if (trip.status !== 'SCHEDULED' && trip.status !== 'BOARDING') {
            throw new common_1.ConflictException('Trip is not open for bookings');
        }
        const [reserved, boarded] = await Promise.all([
            this.prisma.booking.count({ where: { trip_id: tripId, status: 'RESERVED' } }),
            this.prisma.booking.count({ where: { trip_id: tripId, status: 'BOARDED' } }),
        ]);
        if (reserved + boarded >= trip.total_capacity) {
            throw new common_1.ConflictException('No capacity available');
        }
        const ticketCode = this.generateTicketCode();
        return this.prisma.booking.create({
            data: {
                ticket_code: ticketCode,
                trip_id: tripId,
                passenger_user_id: dto.passengerUserId,
                sold_by_user_id: soldByUserId,
                passenger_name: dto.passengerName,
                passenger_phone: dto.passengerPhone,
                has_app_installed: dto.hasAppInstalled || false,
                boarding_stop_id: dto.boardingStopId,
                alighting_stop_id: dto.alightingStopId,
                exact_dropoff_note: dto.exactDropoffNote,
                agreed_price: dto.agreedPrice,
                status: client_1.BookingStatus.RESERVED,
            },
            include: {
                trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true } },
                sold_by: { select: { id: true, full_name: true } },
                boarding_stop: { select: { id: true, stop_name: true } },
                alighting_stop: { select: { id: true, stop_name: true } },
            },
        });
    }
    async findById(bookingId) {
        const booking = await this.prisma.booking.findUnique({
            where: { id: bookingId },
            include: {
                trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true, status: true, driver_id: true } },
                sold_by: { select: { id: true, full_name: true, phone: true } },
                boarding_stop: { select: { id: true, stop_name: true } },
                alighting_stop: { select: { id: true, stop_name: true } },
                passenger: { select: { id: true, full_name: true, phone: true } },
            },
        });
        if (!booking)
            throw new common_1.NotFoundException('Booking not found');
        return booking;
    }
    async findByTicketCode(ticketCode) {
        const booking = await this.prisma.booking.findUnique({
            where: { ticket_code: ticketCode },
            include: {
                trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true, status: true, driver_id: true } },
                sold_by: { select: { id: true, full_name: true } },
                boarding_stop: { select: { id: true, stop_name: true } },
                alighting_stop: { select: { id: true, stop_name: true } },
            },
        });
        if (!booking)
            throw new common_1.NotFoundException('Booking not found');
        return booking;
    }
    async findMany(filters) {
        const where = {};
        if (filters.tripId)
            where.trip_id = filters.tripId;
        if (filters.soldByUserId)
            where.sold_by_user_id = filters.soldByUserId;
        if (filters.passengerPhone)
            where.passenger_phone = filters.passengerPhone;
        if (filters.status?.length)
            where.status = { in: filters.status };
        const bookings = await this.prisma.booking.findMany({
            where,
            orderBy: { created_at: 'desc' },
            take: (filters.take || 20) + 1,
            cursor: filters.cursor ? { id: filters.cursor } : undefined,
            include: {
                trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true, status: true } },
                sold_by: { select: { id: true, full_name: true } },
                boarding_stop: { select: { id: true, stop_name: true } },
                alighting_stop: { select: { id: true, stop_name: true } },
            },
        });
        let nextCursor;
        if (bookings.length > (filters.take || 20)) {
            const nextItem = bookings.pop();
            nextCursor = nextItem.id;
        }
        return { items: bookings, nextCursor };
    }
    async board(bookingId, collectorId, dto) {
        const booking = await this.findById(bookingId);
        if (booking.status !== 'RESERVED') {
            throw new common_1.ConflictException(`Cannot board booking in status ${booking.status}`);
        }
        if (dto.collectedAmount !== booking.agreed_price) {
            throw new common_1.ConflictException('Collected amount does not match agreed price');
        }
        const updated = await this.prisma.booking.update({
            where: { id: bookingId },
            data: {
                status: client_1.BookingStatus.BOARDED,
                amount_collected: dto.collectedAmount,
                collected_by_user_id: collectorId,
                boarded_at: new Date(),
                boarded_lat: dto.lat,
                boarded_lng: dto.lng,
            },
        });
        return updated;
    }
    async alight(bookingId) {
        const booking = await this.findById(bookingId);
        if (booking.status !== 'BOARDED') {
            throw new common_1.ConflictException(`Cannot alight booking in status ${booking.status}`);
        }
        return this.prisma.booking.update({
            where: { id: bookingId },
            data: {
                status: client_1.BookingStatus.ALIGHTED,
                alighted_at: new Date(),
            },
        });
    }
    async markNoShow(bookingId) {
        const booking = await this.findById(bookingId);
        if (booking.status !== 'RESERVED') {
            throw new common_1.ConflictException(`Cannot mark no-show for booking in status ${booking.status}`);
        }
        return this.prisma.booking.update({
            where: { id: bookingId },
            data: { status: client_1.BookingStatus.NO_SHOW },
        });
    }
    async cancel(bookingId, userId) {
        const booking = await this.findById(bookingId);
        if (booking.status !== 'RESERVED') {
            throw new common_1.ConflictException(`Cannot cancel booking in status ${booking.status}`);
        }
        if (booking.sold_by_user_id !== userId && booking.trip.driver_id !== userId) {
            throw new common_1.ForbiddenException('Not authorized to cancel this booking');
        }
        return this.prisma.booking.update({
            where: { id: bookingId },
            data: { status: client_1.BookingStatus.CANCELLED },
        });
    }
    async getCapacity(tripId) {
        const trip = await this.prisma.trip.findUnique({
            where: { id: tripId },
            select: { total_capacity: true },
        });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        const [reserved, boarded, noShow, cancelled] = await Promise.all([
            this.prisma.booking.count({ where: { trip_id: tripId, status: 'RESERVED' } }),
            this.prisma.booking.count({ where: { trip_id: tripId, status: 'BOARDED' } }),
            this.prisma.booking.count({ where: { trip_id: tripId, status: 'NO_SHOW' } }),
            this.prisma.booking.count({ where: { trip_id: tripId, status: 'CANCELLED' } }),
        ]);
        const available = trip.total_capacity - reserved - boarded;
        return {
            total: trip.total_capacity,
            reserved,
            boarded,
            noShow,
            cancelled,
            available: Math.max(0, available),
            occupancyPercent: Math.round(((reserved + boarded) / trip.total_capacity) * 100),
        };
    }
    generateTicketCode() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        for (let i = 0; i < 8; i++) {
            code += chars[Math.floor(Math.random() * chars.length)];
        }
        return code;
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map