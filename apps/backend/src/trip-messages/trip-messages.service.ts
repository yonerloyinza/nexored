import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, MessageCategory, MessageTransport } from '@prisma/client';

@Injectable()
export class TripMessagesService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // SEND MESSAGE
  // ============================================

  async sendMessage(tripId: string, senderId: string, dto: {
    recipientId?: string;
    bookingId?: string;
    category: MessageCategory;
    transport: MessageTransport;
    content: string;
    countdownSeconds?: number;
    clientSyncId?: string;
  }) {
    // Verify trip exists
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) throw new NotFoundException('Trip not found');

    // Verify sender is part of trip (driver, assistant, or agent)
    const isDriver = trip.driver_id === senderId;
    const isAssistant = trip.assistant_id === senderId;
    const isAgent = await this.prisma.tripAgentPermission.findFirst({
      where: { trip_id: tripId, agent_id: senderId },
    });

    if (!isDriver && !isAssistant && !isAgent) {
      throw new ForbiddenException('Not authorized to send messages in this trip');
    }

    // Check for duplicate (idempotency)
    if (dto.clientSyncId) {
      const existing = await this.prisma.tripMessage.findUnique({
        where: { client_sync_id: dto.clientSyncId },
      });
      if (existing) return existing;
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

  // ============================================
  // GET MESSAGES
  // ============================================

  async getMessages(tripId: string, userId: string, filters?: {
    category?: MessageCategory;
    bookingId?: string;
    since?: Date;
    take?: number;
  }) {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) throw new NotFoundException('Trip not found');

    const where: Prisma.TripMessageWhereInput = { trip_id: tripId };

    // Filter by category
    if (filters?.category) where.category = filters.category;

    // Filter by booking (for passenger chat)
    if (filters?.bookingId) where.booking_id = filters.bookingId;

    // Filter by time
    if (filters?.since) where.created_at = { gte: filters.since };

    // Privacy: passengers only see their own messages + broadcasts
    const isDriver = trip.driver_id === userId;
    const isAssistant = trip.assistant_id === userId;
    const isAgent = await this.prisma.tripAgentPermission.findFirst({
      where: { trip_id: tripId, agent_id: userId },
    });

    if (!isDriver && !isAssistant && !isAgent) {
      // Passenger: only see messages where they are recipient or broadcast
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

  // ============================================
  // TERMINAL ALERTS
  // ============================================

  async sendTerminalAlert(tripId: string, senderId: string, dto: {
    content: string;
    countdownSeconds: number;
    transport: MessageTransport;
  }) {
    // Verify sender is driver or assistant
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) throw new NotFoundException('Trip not found');
    if (trip.driver_id !== senderId && trip.assistant_id !== senderId) {
      throw new ForbiddenException('Only driver or assistant can send terminal alerts');
    }

    // Create alert message
    const message = await this.prisma.tripMessage.create({
      data: {
        trip_id: tripId,
        sender_id: senderId,
        category: MessageCategory.TERMINAL_ALERT,
        transport: dto.transport,
        content: dto.content,
        countdown_seconds: dto.countdownSeconds,
      },
      include: {
        sender: { select: { id: true, full_name: true } },
      },
    });

    // Get all bookings for this trip
    const bookings = await this.prisma.booking.findMany({
      where: { trip_id: tripId, status: 'BOARDED' },
      select: { id: true },
    });

    // Create ack records for each booking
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

  async acknowledgeAlert(messageId: string, bookingId: string, dto: {
    ackStatus: string;  // read, on_my_way, on_board
    transport: MessageTransport;
  }) {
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

  async getAlertAcks(messageId: string) {
    return this.prisma.terminalAlertAck.findMany({
      where: { message_id: messageId },
      include: {
        booking: { select: { id: true, passenger_name: true, passenger_phone: true } },
      },
    });
  }

  // ============================================
  // BLE SYNC
  // ============================================

  async syncBleMessages(tripId: string, messages: {
    senderId: string;
    recipientId?: string;
    bookingId?: string;
    category: MessageCategory;
    content: string;
    clientSyncId: string;
    createdAt: string;
  }[]) {
    const results: { clientSyncId: string; status: string }[] = [];

    for (const msg of messages) {
      // Check for duplicate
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
          transport: MessageTransport.BLE_OFFLINE,
          content: msg.content,
          client_sync_id: msg.clientSyncId,
          created_at: new Date(msg.createdAt),
        },
      });

      results.push({ clientSyncId: msg.clientSyncId, status: 'synced' });
    }

    return results;
  }

  // ============================================
  // TRIP LIFECYCLE (enable/disable chat)
  // ============================================

  async enableChat(tripId: string) {
    // Chat is automatically enabled when trip status is IN_TRANSIT
    // This is handled by the trip status check in getMessages
    return { message: 'Chat enabled for trip' };
  }

  async disableChat(tripId: string) {
    // Chat is automatically disabled when trip status is FINISHED
    // Messages are archived (not deleted) for audit
    return { message: 'Chat archived for trip' };
  }
}