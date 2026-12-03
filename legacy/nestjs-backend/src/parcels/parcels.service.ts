import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ParcelsService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // PARCEL CRUD
  // ============================================

  async create(tripId: string, soldByUserId: string, dto: {
    senderName: string;
    senderPhone: string;
    receiverName: string;
    receiverPhone: string;
    deliveryStopId?: string;
    deliveryNote?: string;
    description: string;
    photoUrl?: string;
    feeAmount: number;
    isPaid?: boolean;
    clientSyncId?: string;
  }) {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) throw new NotFoundException('Trip not found');

    // Check for duplicate
    if (dto.clientSyncId) {
      const existing = await this.prisma.parcel.findUnique({
        where: { client_sync_id: dto.clientSyncId },
      });
      if (existing) return existing;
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

  async findById(parcelId: string) {
    const parcel = await this.prisma.parcel.findUnique({
      where: { id: parcelId },
      include: {
        trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true, status: true, driver_id: true } },
        sold_by: { select: { id: true, full_name: true, phone: true } },
        delivery_stop: { select: { id: true, stop_name: true } },
        commission_entries: true,
      },
    });

    if (!parcel) throw new NotFoundException('Parcel not found');
    return parcel;
  }

  async findByTrackingCode(trackingCode: string) {
    const parcel = await this.prisma.parcel.findUnique({
      where: { tracking_code: trackingCode },
      include: {
        trip: { select: { id: true, origin_name: true, destination_name: true, departure_time: true, status: true } },
        delivery_stop: { select: { id: true, stop_name: true } },
      },
    });

    if (!parcel) throw new NotFoundException('Parcel not found');
    return parcel;
  }

  async findMany(filters: {
    tripId?: string;
    soldByUserId?: string;
    status?: string[];
    take?: number;
    cursor?: string;
  }) {
    const where: Prisma.ParcelWhereInput = {};

    if (filters.tripId) where.trip_id = filters.tripId;
    if (filters.soldByUserId) where.sold_by_user_id = filters.soldByUserId;
    if (filters.status?.length) where.status = { in: filters.status };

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

    let nextCursor: string | undefined;
    if (parcels.length > (filters.take || 20)) {
      const nextItem = parcels.pop();
      nextCursor = nextItem!.id;
    }

    return { items: parcels, nextCursor };
  }

  // ============================================
  // PARCEL STATUS TRANSITIONS
  // ============================================

  async markDelivered(parcelId: string, userId: string, dto?: { deliveredAt?: string }) {
    const parcel = await this.findById(parcelId);

    if (parcel.status === 'delivered') {
      throw new ConflictException('Parcel already delivered');
    }

    return this.prisma.parcel.update({
      where: { id: parcelId },
      data: {
        status: 'delivered',
        delivered_at: dto?.deliveredAt ? new Date(dto.deliveredAt) : new Date(),
      },
    });
  }

  async markPaid(parcelId: string, userId: string) {
    const parcel = await this.findById(parcelId);

    if (parcel.is_paid) {
      throw new ConflictException('Parcel already paid');
    }

    return this.prisma.parcel.update({
      where: { id: parcelId },
      data: { is_paid: true },
    });
  }

  async transfer(parcelId: string, userId: string, rescueTripId: string) {
    const parcel = await this.findById(parcelId);

    if (parcel.status === 'delivered') {
      throw new ConflictException('Cannot transfer delivered parcel');
    }

    return this.prisma.parcel.update({
      where: { id: parcelId },
      data: {
        trip_id: rescueTripId,
        status: 'transferred',
      },
    });
  }

  // ============================================
  // HELPERS
  // ============================================

  private generateTrackingCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }
}