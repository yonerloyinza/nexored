import { Injectable, NotFoundException, ForbiddenException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, BookingStatus } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // BOOKING CRUD
  // ============================================

  async create(tripId: string, soldByUserId: string, dto: {
    passengerName: string;
    passengerPhone: string;
    passengerUserId?: string;
    boardingStopId?: string;
    alightingStopId?: string;
    exactDropoffNote?: string;
    agreedPrice: number;
    hasAppInstalled?: boolean;
  }) {
    // Verify trip exists and has capacity
    const trip = await this.prisma.trip.findUnique({
      where: { id: tripId },
      select: { id: true, total_capacity: true, status: true, base_price: true },
    });

    if (!trip) throw new NotFoundException('Trip not found');
    if (trip.status !== 'SCHEDULED' && trip.status !== 'BOARDING') {
      throw new ConflictException('Trip is not open for bookings');
    }

    // Check capacity
    const [reserved, boarded] = await Promise.all([
      this.prisma.booking.count({ where: { trip_id: tripId, status: 'RESERVED' } }),
      this.prisma.booking.count({ where: { trip_id: tripId, status: 'BOARDED' } }),
    ]);

    if (reserved + boarded >= trip.total_capacity) {
      throw new ConflictException('No capacity available');
    }

    // Generate ticket code (short, for QR + SMS)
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
        status: BookingStatus.RESERVED,
      },
      include: {
        trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true } },
        sold_by: { select: { id: true, full_name: true } },
        boarding_stop: { select: { id: true, stop_name: true } },
        alighting_stop: { select: { id: true, stop_name: true } },
      },
    });
  }

  async findById(bookingId: string) {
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

    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }

  async findByTicketCode(ticketCode: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { ticket_code: ticketCode },
      include: {
        trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true, status: true, driver_id: true } },
        sold_by: { select: { id: true, full_name: true } },
        boarding_stop: { select: { id: true, stop_name: true } },
        alighting_stop: { select: { id: true, stop_name: true } },
      },
    });

    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }

  async findMany(filters: {
    tripId?: string;
    soldByUserId?: string;
    passengerPhone?: string;
    status?: BookingStatus[];
    take?: number;
    cursor?: string;
  }) {
    const where: Prisma.BookingWhereInput = {};

    if (filters.tripId) where.trip_id = filters.tripId;
    if (filters.soldByUserId) where.sold_by_user_id = filters.soldByUserId;
    if (filters.passengerPhone) where.passenger_phone = filters.passengerPhone;
    if (filters.status?.length) where.status = { in: filters.status };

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

    let nextCursor: string | undefined;
    if (bookings.length > (filters.take || 20)) {
      const nextItem = bookings.pop();
      nextCursor = nextItem!.id;
    }

    return { items: bookings, nextCursor };
  }

  // ============================================
  // BOARDING (Abordaje y Cobro)
  // ============================================

  async board(bookingId: string, collectorId: string, dto: {
    collectedAmount: number;
    lat?: number;
    lng?: number;
  }) {
    const booking = await this.findById(bookingId);

    if (booking.status !== 'RESERVED') {
      throw new ConflictException(`Cannot board booking in status ${booking.status}`);
    }

    if (dto.collectedAmount !== booking.agreed_price) {
      throw new ConflictException('Collected amount does not match agreed price');
    }

    const updated = await this.prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: BookingStatus.BOARDED,
        amount_collected: dto.collectedAmount,
        collected_by_user_id: collectorId,
        boarded_at: new Date(),
        boarded_lat: dto.lat,
        boarded_lng: dto.lng,
      },
    });

    // Generate commission ledger entries (cascade)
    // This will be implemented in CommissionsModule
    // For now, just update the booking

    return updated;
  }

  async alight(bookingId: string) {
    const booking = await this.findById(bookingId);

    if (booking.status !== 'BOARDED') {
      throw new ConflictException(`Cannot alight booking in status ${booking.status}`);
    }

    return this.prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: BookingStatus.ALIGHTED,
        alighted_at: new Date(),
      },
    });
  }

  async markNoShow(bookingId: string) {
    const booking = await this.findById(bookingId);

    if (booking.status !== 'RESERVED') {
      throw new ConflictException(`Cannot mark no-show for booking in status ${booking.status}`);
    }

    return this.prisma.booking.update({
      where: { id: bookingId },
      data: { status: BookingStatus.NO_SHOW },
    });
  }

  async cancel(bookingId: string, userId: string) {
    const booking = await this.findById(bookingId);

    if (booking.status !== 'RESERVED') {
      throw new ConflictException(`Cannot cancel booking in status ${booking.status}`);
    }

    // Verify user is the seller or the driver
    if (booking.sold_by_user_id !== userId && booking.trip.driver_id !== userId) {
      throw new ForbiddenException('Not authorized to cancel this booking');
    }

    return this.prisma.booking.update({
      where: { id: bookingId },
      data: { status: BookingStatus.CANCELLED },
    });
  }

  // ============================================
  // CAPACITY
  // ============================================

  async getCapacity(tripId: string) {
    const trip = await this.prisma.trip.findUnique({
      where: { id: tripId },
      select: { total_capacity: true },
    });

    if (!trip) throw new NotFoundException('Trip not found');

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

  // ============================================
  // HELPERS
  // ============================================

  private generateTicketCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }
}