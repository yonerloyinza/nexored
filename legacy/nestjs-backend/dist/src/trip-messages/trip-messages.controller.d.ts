import { TripMessagesService } from './trip-messages.service';
import { MessageCategory, MessageTransport } from '@prisma/client';
export declare class TripMessagesController {
    private tripMessagesService;
    constructor(tripMessagesService: TripMessagesService);
    sendMessage(tripId: string, senderId: string, dto: {
        recipientId?: string;
        bookingId?: string;
        category: MessageCategory;
        transport: MessageTransport;
        content: string;
        countdownSeconds?: number;
        clientSyncId?: string;
    }): Promise<{
        id: string;
        created_at: Date;
        sender_id: string;
        content: string;
        trip_id: string;
        client_sync_id: string | null;
        booking_id: string | null;
        recipient_id: string | null;
        category: import("@prisma/client").$Enums.MessageCategory;
        transport: import("@prisma/client").$Enums.MessageTransport;
        countdown_seconds: number | null;
    }>;
    getMessages(tripId: string, userId: string, category?: MessageCategory, bookingId?: string, since?: string, take?: number): Promise<({
        booking: {
            id: string;
            ticket_code: string;
            passenger_name: string;
        } | null;
        sender: {
            id: string;
            full_name: string;
        };
        recipient: {
            id: string;
            full_name: string;
        } | null;
    } & {
        id: string;
        created_at: Date;
        sender_id: string;
        content: string;
        trip_id: string;
        client_sync_id: string | null;
        booking_id: string | null;
        recipient_id: string | null;
        category: import("@prisma/client").$Enums.MessageCategory;
        transport: import("@prisma/client").$Enums.MessageTransport;
        countdown_seconds: number | null;
    })[]>;
    sendTerminalAlert(tripId: string, senderId: string, dto: {
        content: string;
        countdownSeconds: number;
        transport: MessageTransport;
    }): Promise<{
        sender: {
            id: string;
            full_name: string;
        };
    } & {
        id: string;
        created_at: Date;
        sender_id: string;
        content: string;
        trip_id: string;
        client_sync_id: string | null;
        booking_id: string | null;
        recipient_id: string | null;
        category: import("@prisma/client").$Enums.MessageCategory;
        transport: import("@prisma/client").$Enums.MessageTransport;
        countdown_seconds: number | null;
    }>;
    syncBleMessages(tripId: string, dto: {
        messages: {
            senderId: string;
            recipientId?: string;
            bookingId?: string;
            category: MessageCategory;
            content: string;
            clientSyncId: string;
            createdAt: string;
        }[];
    }): Promise<{
        clientSyncId: string;
        status: string;
    }[]>;
}
export declare class TerminalAlertsController {
    private tripMessagesService;
    constructor(tripMessagesService: TripMessagesService);
    acknowledgeAlert(messageId: string, dto: {
        bookingId: string;
        ackStatus: string;
        transport: MessageTransport;
    }): Promise<{
        id: string;
        booking_id: string;
        transport: import("@prisma/client").$Enums.MessageTransport;
        message_id: string;
        ack_status: string;
        responded_at: Date;
    }>;
    getAlertAcks(messageId: string): Promise<({
        booking: {
            id: string;
            passenger_name: string;
            passenger_phone: string;
        };
    } & {
        id: string;
        booking_id: string;
        transport: import("@prisma/client").$Enums.MessageTransport;
        message_id: string;
        ack_status: string;
        responded_at: Date;
    })[]>;
}
