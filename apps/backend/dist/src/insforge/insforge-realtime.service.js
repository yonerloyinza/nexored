"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InsforgeRealtimeService = void 0;
const common_1 = require("@nestjs/common");
const insforge_service_1 = require("./insforge.service");
let InsforgeRealtimeService = class InsforgeRealtimeService {
    constructor(insforge) {
        this.insforge = insforge;
        this.wsConnections = new Map();
    }
    getRealtimeEndpoint() {
        const config = this.insforge.getConfig();
        return config.endpoint.replace('http', 'ws') + '/realtime/v1';
    }
    async createChannel(name, type, config) {
        return this.insforge.request('POST', '/realtime/channels', { name, type, config });
    }
    async listChannels() {
        return this.insforge.request('GET', '/realtime/channels');
    }
    async deleteChannel(name) {
        await this.insforge.request('DELETE', `/realtime/channels/${name}`);
    }
    async broadcast(payload) {
        await this.insforge.request('POST', '/realtime/broadcast', payload);
    }
    createSubscription(options) {
        const config = this.insforge.getConfig();
        const wsUrl = `${config.endpoint.replace('http', 'ws')}/realtime/v1/websocket`;
        const ws = new WebSocket(wsUrl, [config.apiKey]);
        ws.onopen = () => {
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
                this.handleMessage(message);
            }
            catch (e) {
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
    handleMessage(message) {
        console.log('Realtime message:', message);
    }
    closeSubscription(channel) {
        const ws = this.wsConnections.get(channel);
        if (ws) {
            ws.close();
            this.wsConnections.delete(channel);
        }
    }
    closeAll() {
        this.wsConnections.forEach((ws) => ws.close());
        this.wsConnections.clear();
    }
    isConnected(channel) {
        const ws = this.wsConnections.get(channel);
        return ws?.readyState === WebSocket.OPEN;
    }
    async subscribeToTableChanges(table, schema = 'public', filter) {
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
    async trackPresence(channel, userId, metadata) {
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
    async leavePresence(channel, userId) {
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
};
exports.InsforgeRealtimeService = InsforgeRealtimeService;
exports.InsforgeRealtimeService = InsforgeRealtimeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [insforge_service_1.InsforgeService])
], InsforgeRealtimeService);
//# sourceMappingURL=insforge-realtime.service.js.map