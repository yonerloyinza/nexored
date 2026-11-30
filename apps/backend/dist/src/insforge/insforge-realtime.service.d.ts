import { InsforgeService } from './insforge.service';
export interface RealtimeChannel {
    id: string;
    name: string;
    type: 'broadcast' | 'presence' | 'postgres_changes';
    config?: Record<string, any>;
    created_at: string;
}
export interface RealtimeMessage {
    event: string;
    payload: any;
    channel: string;
    timestamp: string;
}
export interface SubscriptionOptions {
    channel: string;
    events?: string[];
    filter?: Record<string, any>;
}
export interface BroadcastPayload {
    channel: string;
    event: string;
    payload: any;
}
export declare class InsforgeRealtimeService {
    private insforge;
    private wsConnections;
    constructor(insforge: InsforgeService);
    getRealtimeEndpoint(): string;
    createChannel(name: string, type: 'broadcast' | 'presence' | 'postgres_changes', config?: Record<string, any>): Promise<RealtimeChannel>;
    listChannels(): Promise<RealtimeChannel[]>;
    deleteChannel(name: string): Promise<void>;
    broadcast(payload: BroadcastPayload): Promise<void>;
    createSubscription(options: SubscriptionOptions): WebSocket;
    private handleMessage;
    closeSubscription(channel: string): void;
    closeAll(): void;
    isConnected(channel: string): boolean;
    subscribeToTableChanges(table: string, schema?: string, filter?: Record<string, any>): Promise<WebSocket>;
    trackPresence(channel: string, userId: string, metadata?: Record<string, any>): Promise<void>;
    leavePresence(channel: string, userId: string): Promise<void>;
}
