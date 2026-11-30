import { Injectable } from '@nestjs/common';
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

@Injectable()
export class InsforgeRealtimeService {
  private wsConnections: Map<string, WebSocket> = new Map();

  constructor(private insforge: InsforgeService) {}

  // Get realtime endpoint
  getRealtimeEndpoint(): string {
    const config = this.insforge.getConfig();
    return config.endpoint.replace('http', 'ws') + '/realtime/v1';
  }

  // Create a new channel
  async createChannel(name: string, type: 'broadcast' | 'presence' | 'postgres_changes', config?: Record<string, any>): Promise<RealtimeChannel> {
    return this.insforge.request('POST', '/realtime/channels', { name, type, config });
  }

  // List channels
  async listChannels(): Promise<RealtimeChannel[]> {
    return this.insforge.request('GET', '/realtime/channels');
  }

  // Delete channel
  async deleteChannel(name: string): Promise<void> {
    await this.insforge.request('DELETE', `/realtime/channels/${name}`);
  }

  // Broadcast message to channel (server-side)
  async broadcast(payload: BroadcastPayload): Promise<void> {
    await this.insforge.request('POST', '/realtime/broadcast', payload);
  }

  // Subscribe to channel (client-side WebSocket)
  createSubscription(options: SubscriptionOptions): WebSocket {
    const config = this.insforge.getConfig();
    const wsUrl = `${config.endpoint.replace('http', 'ws')}/realtime/v1/websocket`;
    
    const ws = new WebSocket(wsUrl, [config.apiKey]);
    
    ws.onopen = () => {
      // Send subscription message
      ws.send(JSON.stringify({
        topic: options.channel,
        event: 'phx_join',
        payload: {
          events: options.events || ['*'],
          filter: options.filter || {},
        },
        ref: Date.now().toString(),
      }));
    };

    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        // Handle incoming messages
        this.handleMessage(message);
      } catch (e) {
        console.error('Realtime message parse error:', e);
      }
    };

    ws.onerror = (error) => {
      console.error('Realtime WebSocket error:', error);
    };

    ws.onclose = () => {
      this.wsConnections.delete(options.channel);
    };

    this.wsConnections.set(options.channel, ws);
    return ws;
  }

  private handleMessage(message: any) {
    // Emit event for listeners
    // This would integrate with NestJS event emitter
    console.log('Realtime message:', message);
  }

  // Close subscription
  closeSubscription(channel: string): void {
    const ws = this.wsConnections.get(channel);
    if (ws) {
      ws.close();
      this.wsConnections.delete(channel);
    }
  }

  // Close all connections
  closeAll(): void {
    this.wsConnections.forEach((ws) => ws.close());
    this.wsConnections.clear();
  }

  // Get connection status
  isConnected(channel: string): boolean {
    const ws = this.wsConnections.get(channel);
    return ws?.readyState === WebSocket.OPEN;
  }

  // Postgres Changes subscription (for database real-time updates)
  async subscribeToTableChanges(table: string, schema = 'public', filter?: Record<string, any>): Promise<WebSocket> {
    const channel = `postgres_changes:${schema}:${table}`;
    return this.createSubscription({
      channel,
      events: ['INSERT', 'UPDATE', 'DELETE'],
      filter: {
        ...filter,
        table,
        schema,
      },
    });
  }

  // Presence tracking
  async trackPresence(channel: string, userId: string, metadata?: Record<string, any>): Promise<void> {
    const ws = this.wsConnections.get(channel);
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        topic: channel,
        event: 'presence_state',
        payload: { user_id: userId, metadata },
        ref: Date.now().toString(),
      }));
    }
  }

  // Leave presence
  async leavePresence(channel: string, userId: string): Promise<void> {
    const ws = this.wsConnections.get(channel);
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        topic: channel,
        event: 'presence_diff',
        payload: { leaves: { [userId]: { user_id: userId } } },
        ref: Date.now().toString(),
      }));
    }
  }
}