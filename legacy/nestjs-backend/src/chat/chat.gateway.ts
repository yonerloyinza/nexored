import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { Logger } from '@nestjs/common';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  businessId?: string;
  role?: string;
  memberships?: any[];
}

@WebSocketGateway({
  namespace: '/business/:businessId',
  cors: {
    origin: (process.env.SOCKET_CORS_ORIGIN || 'http://localhost:3001').split(','),
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(ChatGateway.name);
  private userSockets: Map<string, Set<string>> = new Map(); // userId -> Set of socketIds

  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {}

  afterInit(server: Server) {
    this.logger.log('Socket.io gateway initialized');
  }

  async handleConnection(client: AuthenticatedSocket) {
    try {
      // Extract token from handshake auth
      const token = client.handshake.auth?.token || client.handshake.headers?.authorization?.replace('Bearer ', '');
      if (!token) {
        this.logger.warn(`Connection rejected: no token - ${client.id}`);
        client.disconnect();
        return;
      }

      // Verify JWT
      const secret = this.configService.get<string>('JWT_SECRET')!;
      const payload = this.jwtService.verify(token, { secret });

      // Fetch user with business memberships
      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
        include: {
          business_members: {
            where: { status: 'ACTIVE' },
            include: { business: true },
          },
        },
      });

      if (!user || !user.is_active) {
        this.logger.warn(`Connection rejected: user not found or inactive - ${client.id}`);
        client.disconnect();
        return;
      }

      // Get businessId from namespace
      const businessId = client.nsp.name.replace('/business/', '');
      if (!businessId) {
        this.logger.warn(`Connection rejected: no businessId in namespace - ${client.id}`);
        client.disconnect();
        return;
      }

      // Verify user is member of this business
      const membership = user.business_members.find((m) => m.business_id === businessId);
      if (!membership) {
        this.logger.warn(`Connection rejected: not member of business ${businessId} - ${client.id}`);
        client.disconnect();
        return;
      }

      // Attach user info to socket
      client.userId = user.id;
      client.businessId = businessId;
      client.role = membership.role;
      client.memberships = user.business_members;

      // Join rooms
      client.join(`business:${businessId}:${membership.role}`);
      client.join(`user:${user.id}`);
      client.join(`business:${businessId}`);

      // Track user sockets
      if (!this.userSockets.has(user.id)) {
        this.userSockets.set(user.id, new Set());
      }
      this.userSockets.get(user.id)!.add(client.id);

      this.logger.log(`Client connected: ${client.id} (user: ${user.id}, business: ${businessId}, role: ${membership.role})`);
    } catch (error) {
      this.logger.error(`Connection error: ${error.message}`);
      client.disconnect();
    }
  }

  handleDisconnect(client: AuthenticatedSocket) {
    if (client.userId) {
      const sockets = this.userSockets.get(client.userId);
      if (sockets) {
        sockets.delete(client.id);
        if (sockets.size === 0) {
          this.userSockets.delete(client.userId);
        }
      }
    }
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('chat:send')
  async handleSendMessage(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { threadId: string; content: string; mediaUrl?: string },
  ) {
    // This would typically call ChatService.sendMessage
    // For now, broadcast to thread participants
    this.server.to(`thread:${data.threadId}`).emit('chat:message', {
      threadId: data.threadId,
      senderId: client.userId,
      senderRole: client.role,
      content: data.content,
      mediaUrl: data.mediaUrl,
      createdAt: new Date(),
    });
  }

  @SubscribeMessage('order:ack_scan')
  async handleAckScan(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { orderId: string; scanType: string; qrToken: string },
  ) {
    // Acknowledge scan from mobile app (offline sync)
    this.server.to(`order:${data.orderId}`).emit('order:scan_acked', {
      orderId: data.orderId,
      scanType: data.scanType,
      ackedBy: client.userId,
      ackedAt: new Date(),
    });
  }

  @SubscribeMessage('presence:heartbeat')
  handleHeartbeat(@ConnectedSocket() client: AuthenticatedSocket) {
    // Just acknowledge
    return { pong: true, timestamp: new Date() };
  }

  // ============================================
  // SERVER-SIDE EMIT METHODS (called by services)
  // ============================================

  emitOrderCreated(businessId: string, data: any) {
    this.server.to(`business:${businessId}`).emit('order:created', data);
  }

  emitOrderStatusChanged(businessId: string, data: any) {
    this.server.to(`business:${businessId}`).emit('order:status_changed', data);
    if (data.orderId) {
      this.server.to(`order:${data.orderId}`).emit('order:status_changed', data);
    }
  }

  emitOrderScan(businessId: string, data: any) {
    this.server.to(`business:${businessId}`).emit('order:scan', data);
    if (data.orderId) {
      this.server.to(`order:${data.orderId}`).emit('order:scan', data);
    }
  }

  emitWalletUpdated(businessId: string, userId: string, data: any) {
    this.server.to(`business:${businessId}`).emit('wallet:updated', data);
    this.server.to(`user:${userId}`).emit('wallet:updated', data);
  }

  emitChatMessage(threadId: string, data: any) {
    this.server.to(`thread:${threadId}`).emit('chat:message', data);
  }

  emitNotification(userId: string, data: any) {
    this.server.to(`user:${userId}`).emit('notification:new', data);
  }

  emitSettlementStatus(businessId: string, data: any) {
    this.server.to(`business:${businessId}`).emit('settlement:status', data);
  }

  emitBroadcast(businessId: string, data: any) {
    this.server.to(`business:${businessId}`).emit('broadcast:new', data);
  }

  isUserOnline(userId: string): boolean {
    return this.userSockets.has(userId) && this.userSockets.get(userId)!.size > 0;
  }
}