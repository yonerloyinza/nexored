import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
export declare class NotificationsService {
    private prisma;
    private configService;
    private readonly logger;
    private fcmEnabled;
    constructor(prisma: PrismaService, configService: ConfigService);
    sendToUser(userId: string, notification: {
        title: string;
        body: string;
        type: 'order' | 'trip' | 'settlement' | 'chat' | 'broadcast' | 'alert';
        deepLink?: string;
        data?: Record<string, string>;
    }): Promise<{
        sent: boolean;
        reason: string;
    } | {
        sent: boolean;
        reason?: undefined;
    }>;
    sendToTrip(tripId: string, notification: {
        title: string;
        body: string;
        type: 'trip_alert' | 'terminal_alert' | 'breakdown' | 'transfer';
        data?: Record<string, string>;
    }): Promise<{
        sent: boolean;
        reason: string;
        total?: undefined;
    } | {
        sent: number;
        total: number;
        reason?: undefined;
    }>;
    sendTerminalAlert(tripId: string, message: {
        content: string;
        countdownSeconds: number;
    }): Promise<{
        sent: boolean;
        reason: string;
        total?: undefined;
    } | {
        sent: number;
        total: number;
        reason?: undefined;
    }>;
    sendBreakdownAlert(tripId: string, description: string): Promise<{
        sent: boolean;
        reason: string;
        total?: undefined;
    } | {
        sent: number;
        total: number;
        reason?: undefined;
    }>;
    sendTransferAlert(tripId: string, rescueTripId: string): Promise<{
        sent: boolean;
        reason: string;
        total?: undefined;
    } | {
        sent: number;
        total: number;
        reason?: undefined;
    }>;
    sendSms(phone: string, message: string): Promise<{
        sent: boolean;
        provider: string;
        reason?: undefined;
    } | {
        sent: boolean;
        reason: string;
        provider?: undefined;
    }>;
    sendTerminalAlertSms(tripId: string, message: string): Promise<{
        sent: number;
        total: number;
    }>;
    sendWebPush(subscription: {
        endpoint: string;
        keys: {
            p256dh: string;
            auth: string;
        };
    }, payload: {
        title: string;
        body: string;
        icon?: string;
        badge?: string;
        data?: Record<string, string>;
    }): Promise<{
        sent: boolean;
    }>;
}
