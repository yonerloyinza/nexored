import { OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
interface AuthenticatedSocket extends Socket {
    userId?: string;
    businessId?: string;
    role?: string;
    memberships?: any[];
}
export declare class ChatGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    private jwtService;
    private configService;
    private prisma;
    server: Server;
    private readonly logger;
    private userSockets;
    constructor(jwtService: JwtService, configService: ConfigService, prisma: PrismaService);
    afterInit(server: Server): void;
    handleConnection(client: AuthenticatedSocket): Promise<void>;
    handleDisconnect(client: AuthenticatedSocket): void;
    handleSendMessage(client: AuthenticatedSocket, data: {
        threadId: string;
        content: string;
        mediaUrl?: string;
    }): Promise<void>;
    handleAckScan(client: AuthenticatedSocket, data: {
        orderId: string;
        scanType: string;
        qrToken: string;
    }): Promise<void>;
    handleHeartbeat(client: AuthenticatedSocket): {
        pong: boolean;
        timestamp: Date;
    };
    emitOrderCreated(businessId: string, data: any): void;
    emitOrderStatusChanged(businessId: string, data: any): void;
    emitOrderScan(businessId: string, data: any): void;
    emitWalletUpdated(businessId: string, userId: string, data: any): void;
    emitChatMessage(threadId: string, data: any): void;
    emitNotification(userId: string, data: any): void;
    emitSettlementStatus(businessId: string, data: any): void;
    emitBroadcast(businessId: string, data: any): void;
    isUserOnline(userId: string): boolean;
}
export {};
