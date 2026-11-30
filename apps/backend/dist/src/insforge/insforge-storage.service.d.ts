import { InsforgeService } from './insforge.service';
export interface StorageBucket {
    id: string;
    name: string;
    public: boolean;
    file_size_limit?: number;
    allowed_mime_types?: string[];
    created_at: string;
    updated_at: string;
}
export interface StorageFile {
    id: string;
    name: string;
    bucket_id: string;
    owner_id?: string;
    size: number;
    mime_type: string;
    etag: string;
    created_at: string;
    updated_at: string;
    metadata?: Record<string, any>;
}
export interface UploadOptions {
    bucket: string;
    path: string;
    file: Buffer | ReadableStream;
    contentType?: string;
    cacheControl?: string;
    upsert?: boolean;
    metadata?: Record<string, any>;
}
export interface SignedUrlOptions {
    bucket: string;
    path: string;
    expiresIn?: number;
    method?: 'GET' | 'PUT' | 'DELETE';
}
export interface RLSRule {
    id: string;
    bucket_id: string;
    policy_name: string;
    definition: string;
    enabled: boolean;
}
export declare class InsforgeStorageService {
    private insforge;
    constructor(insforge: InsforgeService);
    createBucket(name: string, options?: {
        public?: boolean;
        fileSizeLimit?: number;
        allowedMimeTypes?: string[];
    }): Promise<StorageBucket>;
    getBucket(name: string): Promise<StorageBucket>;
    listBuckets(): Promise<StorageBucket[]>;
    updateBucket(name: string, options: {
        public?: boolean;
        fileSizeLimit?: number;
        allowedMimeTypes?: string[];
    }): Promise<StorageBucket>;
    deleteBucket(name: string): Promise<void>;
    uploadFile(options: UploadOptions): Promise<StorageFile>;
    downloadFile(bucket: string, path: string): Promise<Blob>;
    deleteFile(bucket: string, path: string): Promise<void>;
    listFiles(bucket: string, prefix?: string, limit?: number, offset?: number): Promise<StorageFile[]>;
    getFileInfo(bucket: string, path: string): Promise<StorageFile>;
    createSignedUrl(options: SignedUrlOptions): Promise<{
        signedUrl: string;
    }>;
    batchUpload(files: UploadOptions[]): Promise<StorageFile[]>;
    batchDelete(bucket: string, paths: string[]): Promise<void>;
    createRLSPolicy(bucketId: string, policy: Omit<RLSRule, 'id'>): Promise<RLSRule>;
    getRLSPolicies(bucketId: string): Promise<RLSRule[]>;
    updateRLSPolicy(bucketId: string, policyId: string, updates: Partial<RLSRule>): Promise<RLSRule>;
    deleteRLSPolicy(bucketId: string, policyId: string): Promise<void>;
    generateTenantPolicy(bucketId: string, tenantColumn?: string): RLSRule;
}
