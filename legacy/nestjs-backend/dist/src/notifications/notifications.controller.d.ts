import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private notificationsService;
    constructor(notificationsService: NotificationsService);
    sendToUser(userId: string, dto: {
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
    sendToTrip(tripId: string, dto: {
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
    sendTerminalAlert(tripId: string, dto: {
        content: string;
        countdownSeconds: number;
    }): Promise<{
        push: {
            sent: boolean;
            reason: string;
            total?: undefined;
        } | {
            sent: number;
            total: number;
            reason?: undefined;
        };
        sms: {
            sent: number;
            total: number;
        };
    }>;
    sendBreakdown(tripId: string, dto: {
        description: string;
    }): Promise<{
        sent: boolean;
        reason: string;
        total?: undefined;
    } | {
        sent: number;
        total: number;
        reason?: undefined;
    }>;
    sendTransfer(tripId: string, dto: {
        rescueTripId: string;
    }): Promise<{
        sent: boolean;
        reason: string;
        total?: undefined;
    } | {
        sent: number;
        total: number;
        reason?: undefined;
    }>;
}
