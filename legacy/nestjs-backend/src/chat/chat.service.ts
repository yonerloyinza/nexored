import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, ChatParticipantRole } from '@prisma/client';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async getThreadByOrder(businessId: string, orderId: string, userId: string, userRole: ChatParticipantRole) {
    const thread = await this.prisma.chatThread.findUnique({
      where: { order_id: orderId },
      include: {
        participants: true,
        messages: { orderBy: { created_at: 'desc' }, take: 50 },
      },
    });

    if (!thread) throw new NotFoundException('Chat thread not found');
    if (thread.business_id !== businessId) throw new ForbiddenException('Not your business');

    // Verify participant
    const isParticipant = thread.participants.some((p) => p.user_id === userId);
    if (!isParticipant && userRole !== 'BUSINESS') {
      throw new ForbiddenException('Not a participant in this chat');
    }

    return thread;
  }

  async getThread(businessId: string, threadId: string, userId: string, userRole: ChatParticipantRole) {
    const thread = await this.prisma.chatThread.findUnique({
      where: { id: threadId },
      include: { participants: true },
    });

    if (!thread) throw new NotFoundException('Chat thread not found');
    if (thread.business_id !== businessId) throw new ForbiddenException('Not your business');

    const isParticipant = thread.participants.some((p) => p.user_id === userId);
    if (!isParticipant && userRole !== 'BUSINESS') {
      throw new ForbiddenException('Not a participant in this chat');
    }

    return thread;
  }

  async getMessages(businessId: string, threadId: string, userId: string, userRole: ChatParticipantRole, take?: number, cursor?: string) {
    take = Number(take) || 50;
    const thread = await this.getThread(businessId, threadId, userId, userRole);

    const where: Prisma.ChatMessageWhereInput = { thread_id: threadId };
    const messages = await this.prisma.chatMessage.findMany({
      where,
      orderBy: { created_at: 'desc' },
      take: take + 1,
      cursor: cursor ? { id: cursor } : undefined,
    });

    let nextCursor: string | undefined;
    if (messages.length > take) {
      const nextItem = messages.pop();
      nextCursor = nextItem!.id;
    }

    return { items: messages.reverse(), nextCursor };
  }

  async sendMessage(businessId: string, threadId: string, senderId: string, senderRole: ChatParticipantRole, content: string, mediaUrl?: string, mediaType?: string) {
    const thread = await this.getThread(businessId, threadId, senderId, senderRole);

    const message = await this.prisma.chatMessage.create({
      data: {
        thread_id: threadId,
        sender_id: senderId,
        content,
        media_url: mediaUrl,
        media_type: mediaType,
      },
    });

    // Update thread updated_at
    await this.prisma.chatThread.update({
      where: { id: threadId },
      data: { updated_at: new Date() },
    });

    return message;
  }

  async markAsRead(businessId: string, threadId: string, userId: string) {
    await this.prisma.chatParticipant.update({
      where: { thread_id_user_id: { thread_id: threadId, user_id: userId } },
      data: { last_read_at: new Date() },
    });
  }

  async createBroadcast(businessId: string, senderId: string, title: string, content: string, mediaUrl?: string) {
    // Verify sender is OWNER
    const member = await this.prisma.businessMember.findUnique({
      where: { business_id_user_id: { business_id: businessId, user_id: senderId } },
    });
    if (!member || member.role !== 'OWNER') {
      throw new ForbiddenException('Only owners can send broadcasts');
    }

    return this.prisma.broadcastMessage.create({
      data: { business_id: businessId, sender_id: senderId, title, content, media_url: mediaUrl },
    });
  }

  async getBroadcasts(businessId: string, take?: number, cursor?: string) {
    take = Number(take) || 20;
    const where: Prisma.BroadcastMessageWhereInput = { business_id: businessId };
    const broadcasts = await this.prisma.broadcastMessage.findMany({
      where,
      orderBy: { sent_at: 'desc' },
      take: take + 1,
      cursor: cursor ? { id: cursor } : undefined,
      include: { sender: { select: { id: true, full_name: true } } },
    });

    let nextCursor: string | undefined;
    if (broadcasts.length > take) {
      const nextItem = broadcasts.pop();
      nextCursor = nextItem!.id;
    }

    return { items: broadcasts, nextCursor };
  }
}