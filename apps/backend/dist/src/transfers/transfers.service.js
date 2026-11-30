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
exports.TransfersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TransfersService = class TransfersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async transferTrip(tripId, driverId, dto) {
        const trip = await this.prisma.trip.findFirst({
            where: { id: tripId, driver_id: driverId },
        });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found or not owned by driver');
        const rescueTrip = await this.prisma.trip.findUnique({ where: { id: dto.rescueTripId } });
        if (!rescueTrip)
            throw new common_1.NotFoundException('Rescue trip not found');
        if (rescueTrip.status !== 'SCHEDULED' && rescueTrip.status !== 'BOARDING') {
            throw new common_1.ConflictException('Rescue trip is not available');
        }
        return this.prisma.$transaction(async (tx) => {
            await tx.trip.update({
                where: { id: tripId },
                data: { status: 'TRANSFERRED', transferred_to_trip_id: dto.rescueTripId },
            });
            await tx.booking.updateMany({
                where: { trip_id: tripId },
                data: { trip_id: dto.rescueTripId, status: 'TRANSFERRED' },
            });
            await tx.parcel.updateMany({
                where: { trip_id: tripId },
                data: { trip_id: dto.rescueTripId, status: 'transferred' },
            });
            await tx.tripEvent.create({
                data: {
                    trip_id: tripId,
                    reported_by: driverId,
                    event_type: 'transfer_completed',
                    description: `Transferred to trip ${dto.rescueTripId}: ${dto.reason}`,
                },
            });
            return tx.trip.findUnique({ where: { id: tripId } });
        });
    }
    async transferBooking(bookingId, userId, dto) {
        const booking = await this.prisma.booking.findUnique({
            where: { id: bookingId },
            include: { trip: true },
        });
        if (!booking)
            throw new common_1.NotFoundException('Booking not found');
        if (booking.trip.driver_id !== userId) {
            throw new common_1.ForbiddenException('Not authorized');
        }
        if (booking.status === 'CANCELLED' || booking.status === 'ALIGHTED') {
            throw new common_1.ConflictException('Cannot transfer this booking');
        }
        const rescueTrip = await this.prisma.trip.findUnique({ where: { id: dto.rescueTripId } });
        if (!rescueTrip)
            throw new common_1.NotFoundException('Rescue trip not found');
        return this.prisma.booking.update({
            where: { id: bookingId },
            data: {
                trip_id: dto.rescueTripId,
                status: 'TRANSFERRED',
            },
        });
    }
};
exports.TransfersService = TransfersService;
exports.TransfersService = TransfersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TransfersService);
//# sourceMappingURL=transfers.service.js.map