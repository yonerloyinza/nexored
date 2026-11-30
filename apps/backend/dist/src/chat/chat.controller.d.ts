import { ChatService } from './chat.service';
import { Role } from '@prisma/client';
export declare class ChatController {
    private chatService;
    constructor(chatService: ChatService);
    getOrderChat(businessId: string, userId: string, role: Role, orderId: string): Promise<{
        messages: {
            id: string;
            created_at: Date;
            thread_id: string;
            sender_id: string;
            content: string;
            media_url: string | null;
            media_type: string | null;
        }[];
        participants: {
            id: string;
            user_id: string;
            role: import("@prisma/client").$Enums.ChatParticipantRole;
            joined_at: Date;
            thread_id: string;
            last_read_at: Date | null;
        }[];
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string | null;
        order_id: string | null;
        title: string | null;
    }>;
    getThread(businessId: string, userId: string, role: Role, threadId: string): Promise<{
        participants: {
            id: string;
            user_id: string;
            role: import("@prisma/client").$Enums.ChatParticipantRole;
            joined_at: Date;
            thread_id: string;
            last_read_at: Date | null;
        }[];
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string | null;
        order_id: string | null;
        title: string | null;
    }>;
    getMessages(businessId: string, userId: string, role: Role, threadId: string, take?: number, cursor?: string): Promise<{
        items: {
            id: string;
            created_at: Date;
            thread_id: string;
            sender_id: string;
            content: string;
            media_url: string | null;
            media_type: string | null;
        }[];
        nextCursor: string | undefined;
    }>;
    sendMessage(businessId: string, userId: string, role: Role, threadId: string, idempotencyKey: string, dto: {
        content: string;
        mediaUrl?: string;
        mediaType?: string;
    }): Promise<{
        id: string;
        created_at: Date;
        thread_id: string;
        sender_id: string;
        content: string;
        media_url: string | null;
        media_type: string | null;
    }>;
    markAsRead(businessId: string, userId: string, threadId: string): Promise<{
        success: boolean;
    }>;
    createBroadcast(businessId: string, userId: string, idempotencyKey: string, dto: {
        title: string;
        content: string;
        mediaUrl?: string;
    }): Promise<{
        id: string;
        business_id: string;
        title: string;
        sender_id: string;
        content: string;
        media_url: string | null;
        sent_at: Date;
    }>;
    getBroadcasts(businessId: string, take?: number, cursor?: string): Promise<{
        items: ({
            sender: {
                id: string;
                full_name: string;
            };
        } & {
            id: string;
            business_id: string;
            title: string;
            sender_id: string;
            content: string;
            media_url: string | null;
            sent_at: Date;
        })[];
        nextCursor: string | undefined;
    }>;
    private mapRoleToParticipant;
}
