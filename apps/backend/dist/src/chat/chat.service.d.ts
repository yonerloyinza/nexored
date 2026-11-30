import { PrismaService } from '../prisma/prisma.service';
import { ChatParticipantRole } from '@prisma/client';
export declare class ChatService {
    private prisma;
    constructor(prisma: PrismaService);
    getThreadByOrder(businessId: string, orderId: string, userId: string, userRole: ChatParticipantRole): Promise<{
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
    getThread(businessId: string, threadId: string, userId: string, userRole: ChatParticipantRole): Promise<{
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
    getMessages(businessId: string, threadId: string, userId: string, userRole: ChatParticipantRole, take?: number, cursor?: string): Promise<{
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
    sendMessage(businessId: string, threadId: string, senderId: string, senderRole: ChatParticipantRole, content: string, mediaUrl?: string, mediaType?: string): Promise<{
        id: string;
        created_at: Date;
        thread_id: string;
        sender_id: string;
        content: string;
        media_url: string | null;
        media_type: string | null;
    }>;
    markAsRead(businessId: string, threadId: string, userId: string): Promise<void>;
    createBroadcast(businessId: string, senderId: string, title: string, content: string, mediaUrl?: string): Promise<{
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
}
