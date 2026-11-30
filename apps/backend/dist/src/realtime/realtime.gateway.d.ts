import { OnGatewayInit } from '@nestjs/websockets';
import { Server } from 'socket.io';
export declare class RealtimeGateway implements OnGatewayInit {
    server: Server;
    private readonly logger;
    afterInit(server: Server): void;
    broadcast(event: string, data: any): void;
    to(room: string): import("socket.io").BroadcastOperator<import("socket.io/dist/typed-events").DecorateAcknowledgementsWithMultipleResponses<import("socket.io").DefaultEventsMap>, any>;
}
