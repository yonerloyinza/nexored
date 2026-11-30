import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class AgentLandingService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // LANDING PAGE MANAGEMENT
  // ============================================

  async createLanding(userId: string, data: {
    slug: string;
    title: string;
    bio?: string;
    avatarUrl?: string;
    coverUrl?: string;
    phone?: string;
    whatsapp?: string;
    email?: string;
  }) {
    // Check slug uniqueness
    const existing = await this.prisma.agentLanding.findUnique({ where: { slug: data.slug } });
    if (existing) throw new ConflictException('Slug already taken');

    return this.prisma.agentLanding.create({
      data: {
        user_id: userId,
        slug: data.slug,
        title: data.title,
        bio: data.bio,
        avatar_url: data.avatarUrl,
        cover_url: data.coverUrl,
        phone: data.phone,
        whatsapp: data.whatsapp,
        email: data.email,
      },
      include: { promoted_items: { include: { item: true, business: true } } },
    });
  }

  async getMyLandings(userId: string) {
    return this.prisma.agentLanding.findMany({
      where: { user_id: userId },
      include: { promoted_items: { include: { item: true, business: true }, orderBy: { sort_order: 'asc' } } },
      orderBy: { created_at: 'desc' },
    });
  }

  async getLandingBySlug(slug: string) {
    const landing = await this.prisma.agentLanding.findUnique({
      where: { slug, is_active: true },
      include: {
        user: { select: { id: true, full_name: true, avatar_url: true } },
        promoted_items: {
          include: { item: true, business: { select: { id: true, name: true, logo_url: true, phone: true, address: true } } },
          orderBy: { sort_order: 'asc' },
        },
      },
    });
    if (!landing) throw new NotFoundException('Landing page not found');
    return landing;
  }

  async updateLanding(landingId: string, userId: string, data: Partial<{
    title: string;
    bio: string;
    avatarUrl: string;
    coverUrl: string;
    phone: string;
    whatsapp: string;
    email: string;
    isActive: boolean;
  }>) {
    const landing = await this.prisma.agentLanding.findUnique({ where: { id: landingId } });
    if (!landing) throw new NotFoundException('Landing not found');
    if (landing.user_id !== userId) throw new ForbiddenException('Not your landing');

    return this.prisma.agentLanding.update({
      where: { id: landingId },
      data: {
        title: data.title,
        bio: data.bio,
        avatar_url: data.avatarUrl,
        cover_url: data.coverUrl,
        phone: data.phone,
        whatsapp: data.whatsapp,
        email: data.email,
        is_active: data.isActive,
      },
      include: { promoted_items: { include: { item: true, business: true } } },
    });
  }

  async deleteLanding(landingId: string, userId: string) {
    const landing = await this.prisma.agentLanding.findUnique({ where: { id: landingId } });
    if (!landing) throw new NotFoundException('Landing not found');
    if (landing.user_id !== userId) throw new ForbiddenException('Not your landing');
    await this.prisma.agentLanding.delete({ where: { id: landingId } });
    return { message: 'Landing deleted' };
  }

  // ============================================
  // PROMOTED ITEMS
  // ============================================

  async promoteItem(landingId: string, userId: string, data: {
    itemId: string;
    businessId: string;
    sortOrder?: number;
    isFeatured?: boolean;
    customTitle?: string;
    customCopy?: string;
  }) {
    const landing = await this.prisma.agentLanding.findUnique({ where: { id: landingId } });
    if (!landing) throw new NotFoundException('Landing not found');
    if (landing.user_id !== userId) throw new ForbiddenException('Not your landing');

    // Verify item exists and belongs to business
    const item = await this.prisma.item.findFirst({ where: { id: data.itemId, business_id: data.businessId } });
    if (!item) throw new NotFoundException('Item not found');

    // Verify agent is member of business
    const member = await this.prisma.businessMember.findUnique({
      where: { business_id_user_id: { business_id: data.businessId, user_id: userId } },
    });
    if (!member || member.role !== 'AGENT') throw new ForbiddenException('Not an agent of this business');

    return this.prisma.agentPromotedItem.create({
      data: {
        landing_id: landingId,
        item_id: data.itemId,
        business_id: data.businessId,
        sort_order: data.sortOrder || 0,
        is_featured: data.isFeatured || false,
        custom_title: data.customTitle,
        custom_copy: data.customCopy,
      },
      include: { item: true, business: true },
    });
  }

  async removePromotedItem(landingId: string, userId: string, promotedItemId: string) {
    const landing = await this.prisma.agentLanding.findUnique({ where: { id: landingId } });
    if (!landing) throw new NotFoundException('Landing not found');
    if (landing.user_id !== userId) throw new ForbiddenException('Not your landing');

    await this.prisma.agentPromotedItem.delete({ where: { id: promotedItemId } });
    return { message: 'Promoted item removed' };
  }

  // ============================================
  // APPOINTMENTS
  // ============================================

  async createAppointment(data: {
    landingSlug: string;
    customerName: string;
    customerPhone: string;
    customerEmail?: string;
    customerNotes?: string;
    itemId?: string;
    type: string;
    title: string;
    description?: string;
    scheduledAt: Date;
    durationMinutes?: number;
    location?: string;
    details?: any;
  }) {
    const landing = await this.prisma.agentLanding.findUnique({
      where: { slug: data.landingSlug, is_active: true },
    });
    if (!landing) throw new NotFoundException('Landing page not found');

    const appointment = await this.prisma.appointment.create({
      data: {
        landing_id: landing.id,
        agent_id: landing.user_id,
        item_id: data.itemId,
        customer_name: data.customerName,
        customer_phone: data.customerPhone,
        customer_email: data.customerEmail,
        customer_notes: data.customerNotes,
        type: data.type as any,
        title: data.title,
        description: data.description,
        scheduled_at: data.scheduledAt,
        duration_minutes: data.durationMinutes || 60,
        location: data.location,
        details: data.details,
        status: 'PENDING',
      },
      include: { landing: true, agent: { select: { id: true, full_name: true, email: true, phone: true } } },
    });

    // Create chat thread for appointment
    const chatThread = await this.prisma.chatThread.create({
      data: {
        business_id: null, // Appointment chat is not tied to a business
        title: `Cita: ${data.title}`,
        participants: {
          create: [
            { user_id: landing.user_id, role: 'BUSINESS' },
          ],
        },
      },
    });

    // Update appointment with chat thread and expiry (24h after appointment)
    const chatExpiresAt = new Date(data.scheduledAt.getTime() + 24 * 60 * 60 * 1000);
    await this.prisma.appointment.update({
      where: { id: appointment.id },
      data: { chat_thread_id: chatThread.id, chat_expires_at: chatExpiresAt },
    });

    return { ...appointment, chatThreadId: chatThread.id };
  }

  async getAppointments(agentId: string, filters: {
    status?: string[];
    take?: number;
    cursor?: string;
  }) {
    const where: Prisma.AppointmentWhereInput = { agent_id: agentId };
    if (filters.status?.length) where.status = { in: filters.status as any };

    const appointments = await this.prisma.appointment.findMany({
      where,
      orderBy: { scheduled_at: 'desc' },
      take: (filters.take || 20) + 1,
      cursor: filters.cursor ? { id: filters.cursor } : undefined,
      include: {
        landing: { select: { id: true, slug: true, title: true } },
        item: { select: { id: true, name: true, type: true } },
      },
    });

    let nextCursor: string | undefined;
    if (appointments.length > (filters.take || 20)) {
      const nextItem = appointments.pop();
      nextCursor = nextItem!.id;
    }

    return { items: appointments, nextCursor };
  }

  async getAppointmentById(appointmentId: string, agentId: string) {
    const appointment = await this.prisma.appointment.findFirst({
      where: { id: appointmentId, agent_id: agentId },
      include: {
        landing: true,
        item: true,
        chat_thread: { include: { messages: { orderBy: { created_at: 'asc' } } } },
      },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');
    return appointment;
  }

  async confirmAppointment(appointmentId: string, agentId: string) {
    const appointment = await this.prisma.appointment.findFirst({
      where: { id: appointmentId, agent_id: agentId },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');
    if (appointment.status !== 'PENDING') throw new ConflictException('Appointment is not pending');

    return this.prisma.appointment.update({
      where: { id: appointmentId },
      data: { status: 'CONFIRMED', confirmed_at: new Date() },
    });
  }

  async cancelAppointment(appointmentId: string, agentId: string, reason: string) {
    const appointment = await this.prisma.appointment.findFirst({
      where: { id: appointmentId, agent_id: agentId },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');
    if (['COMPLETED', 'CANCELLED', 'AUTO_EXPIRED'].includes(appointment.status)) {
      throw new ConflictException('Appointment cannot be cancelled');
    }

    return this.prisma.appointment.update({
      where: { id: appointmentId },
      data: { status: 'CANCELLED', cancelled_at: new Date(), cancel_reason: reason },
    });
  }

  async completeAppointment(appointmentId: string, agentId: string) {
    const appointment = await this.prisma.appointment.findFirst({
      where: { id: appointmentId, agent_id: agentId },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');

    return this.prisma.appointment.update({
      where: { id: appointmentId },
      data: { status: 'COMPLETED', completed_at: new Date() },
    });
  }

  // ============================================
  // AUTO-CLEANUP: Expired chats
  // ============================================

  async cleanupExpiredChats() {
    const now = new Date();
    const expiredAppointments = await this.prisma.appointment.findMany({
      where: {
        chat_expires_at: { lt: now },
        chat_thread_id: { not: null },
      },
      select: { id: true, chat_thread_id: true },
    });

    for (const apt of expiredAppointments) {
      if (apt.chat_thread_id) {
        // Delete all messages in the thread
        await this.prisma.chatMessage.deleteMany({ where: { thread_id: apt.chat_thread_id } });
        // Clear chat thread reference
        await this.prisma.appointment.update({
          where: { id: apt.id },
          data: { chat_thread_id: null, chat_expires_at: null },
        });
      }
    }

    return { cleaned: expiredAppointments.length };
  }

  async getPublicAppointment(appointmentId: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id: appointmentId },
      select: {
        id: true,
        title: true,
        description: true,
        type: true,
        scheduled_at: true,
        duration_minutes: true,
        location: true,
        status: true,
        customer_name: true,
        agent: { select: { id: true, full_name: true, avatar_url: true, phone: true } },
        landing: { select: { slug: true, title: true } },
      },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');
    return appointment;
  }
}