import { SyncService } from './sync.service';
export declare class SyncController {
    private syncService;
    constructor(syncService: SyncService);
    processBatch(userId: string, dto: {
        events: {
            clientSyncId: string;
            entityType: string;
            entityId: string;
            operation: 'create' | 'update' | 'delete';
            payload: any;
            deviceTimestamp: string;
        }[];
    }): Promise<{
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
    getStatus(userId: string): Promise<{
        pendingCount: number;
        lastSyncAt: string;
        status: string;
    }>;
}
