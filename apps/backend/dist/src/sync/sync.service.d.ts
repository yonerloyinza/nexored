import { PrismaService } from '../prisma/prisma.service';
interface SyncEvent {
    clientSyncId: string;
    entityType: string;
    entityId: string;
    operation: 'create' | 'update' | 'delete';
    payload: any;
    deviceTimestamp: string;
}
export declare class SyncService {
    private prisma;
    constructor(prisma: PrismaService);
    processBatch(events: SyncEvent[]): Promise<{
        processed: {
            clientSyncId: string;
            status: string;
            serverId?: string;
        }[];
        rejected: {
            clientSyncId: string;
            reason: string;
        }[];
    }>;
    private processEvent;
    private findExistingBySyncId;
    private processBookingEvent;
    private processParcelEvent;
    private processTripMessageEvent;
    private processTripEventEvent;
    private processGpsPingEvent;
    private processTerminalAckEvent;
    getSyncStatus(userId: string): Promise<{
        pendingCount: number;
        lastSyncAt: string;
        status: string;
    }>;
}
export {};
