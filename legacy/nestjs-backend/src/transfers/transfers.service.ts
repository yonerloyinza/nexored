import { Injectable, NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TransfersService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // TRANSFER TRIP (Transbordo)
  // ============================================

  async transferTrip(tripId: string, driverId: string, dto: {
    rescueTripId: string;
    reason: string;
  }) {
    const trip = await this.prisma.trip.findFirst({
      where: { id: tripId, driver_id: driverId },
    });
    if (!trip) throw new NotFoundException('Trip not found or not owned by driver');

    const rescueTrip = await this.prisma.trip.findUnique({ where: { id: dto.rescueTripId } });
    if (!rescueTrip) throw new NotFoundException('Rescue trip not found');
    if (rescueTrip.status !== 'SCHEDULED' && rescueTrip.status !== 'BOARDING') {
      throw new ConflictException('Rescue trip is not available');
    }

    return this.prisma.$transaction(async (tx) => {
      // Update original trip
      await tx.trip.update({
        where: { id: tripId },
        data: { status: 'TRANSFERRED', transferred_to_trip_id: dto.rescueTripId },
      });

      // Migrate bookings
      await tx.booking.updateMany({
        where: { trip_id: tripId },
        data: { trip_id: dto.rescueTripId, status: 'TRANSFERRED' },
      });

      // Migrate parcels
      await tx.parcel.updateMany({
        where: { trip_id: tripId },
        data: { trip_id: dto.rescueTripId, status: 'transferred' },
      });

      // Create trip event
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

  // ============================================
  // TRANSFER BOOKING (Individual)
  // ============================================

  async transferBooking(bookingId: string, userId: string, dto: {
    rescueTripId: string;
    reason: string;
  }) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: { trip: true },
    });
    if (!booking) throw new NotFoundException('Booking not found');

    if (booking.trip.driver_id !== userId) {
      throw new ForbiddenException('Not authorized');
    }

    if (booking.status === 'CANCELLED' || booking.status === 'ALIGHTED') {
      throw new ConflictException('Cannot transfer this booking');
    }

    const rescueTrip = await this.prisma.trip.findUnique({ where: { id: dto.rescueTripId } });
    if (!rescueTrip) throw new NotFoundException('Rescue trip not found');

    return this.prisma.booking.update({
      where: { id: bookingId },
      data: {
        trip_id: dto.rescueTripId,
        status: 'TRANSFERRED',
      },
    });
  }
}