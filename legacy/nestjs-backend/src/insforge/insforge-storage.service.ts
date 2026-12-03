import { Injectable } from '@nestjs/common';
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
  definition: string; // SQL policy
  enabled: boolean;
}

@Injectable()
export class InsforgeStorageService {
  constructor(private insforge: InsforgeService) {}

  // Bucket management
  async createBucket(name: string, options?: { public?: boolean; fileSizeLimit?: number; allowedMimeTypes?: string[] }): Promise<StorageBucket> {
    return this.insforge.request('POST', '/storage/buckets', { name, ...options });
  }

  async getBucket(name: string): Promise<StorageBucket> {
    return this.insforge.request('GET', `/storage/buckets/${name}`);
  }

  async listBuckets(): Promise<StorageBucket[]> {
    return this.insforge.request('GET', '/storage/buckets');
  }

  async updateBucket(name: string, options: { public?: boolean; fileSizeLimit?: number; allowedMimeTypes?: string[] }): Promise<StorageBucket> {
    return this.insforge.request('PATCH', `/storage/buckets/${name}`, options);
  }

  async deleteBucket(name: string): Promise<void> {
    await this.insforge.request('DELETE', `/storage/buckets/${name}`);
  }

  // File operations
  async uploadFile(options: UploadOptions): Promise<StorageFile> {
    const formData = new FormData();
    formData.append('file', options.file instanceof Buffer ? new Blob([options.file]) : options.file, options.path);
    if (options.contentType) formData.append('contentType', options.contentType);
    if (options.cacheControl) formData.append('cacheControl', options.cacheControl);
    if (options.upsert) formData.append('upsert', 'true');
    if (options.metadata) formData.append('metadata', JSON.stringify(options.metadata));

    return this.insforge.request('POST', `/storage/buckets/${options.bucket}/objects`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }

  async downloadFile(bucket: string, path: string): Promise<Blob> {
    const response = await fetch(`${this.insforge.getConfig().endpoint}/api/v1/storage/buckets/${bucket}/objects/${path}`, {
      headers: this.insforge.getHeaders(),
    });
    if (!response.ok) throw new Error('Download failed');
    return response.blob();
  }

  async deleteFile(bucket: string, path: string): Promise<void> {
    await this.insforge.request('DELETE', `/storage/buckets/${bucket}/objects/${path}`);
  }

  async listFiles(bucket: string, prefix?: string, limit = 100, offset = 0): Promise<StorageFile[]> {
    const params = new URLSearchParams({ limit: limit.toString(), offset: offset.toString() });
    if (prefix) params.append('prefix', prefix);
    return this.insforge.request('GET', `/storage/buckets/${bucket}/objects?${params.toString()}`);
  }

  async getFileInfo(bucket: string, path: string): Promise<StorageFile> {
    return this.insforge.request('GET', `/storage/buckets/${bucket}/objects/${path}`);
  }

  // Signed URLs
  async createSignedUrl(options: SignedUrlOptions): Promise<{ signedUrl: string }> {
    return this.insforge.request('POST', `/storage/buckets/${options.bucket}/objects/${options.path}/signed-url`, {
      expires_in: options.expiresIn || 3600,
      method: options.method || 'GET',
    });
  }

  // Batch operations
  async batchUpload(files: UploadOptions[]): Promise<StorageFile[]> {
    return this.insforge.request('POST', '/storage/batch-upload', { files });
  }

  async batchDelete(bucket: string, paths: string[]): Promise<void> {
    await this.insforge.request('POST', `/storage/buckets/${bucket}/batch-delete`, { paths });
  }

  // RLS Policies
  async createRLSPolicy(bucketId: string, policy: Omit<RLSRule, 'id'>): Promise<RLSRule> {
    return this.insforge.request('POST', `/storage/buckets/${bucketId}/policies`, policy);
  }

  async getRLSPolicies(bucketId: string): Promise<RLSRule[]> {
    return this.insforge.request('GET', `/storage/buckets/${bucketId}/policies`);
  }

  async updateRLSPolicy(bucketId: string, policyId: string, updates: Partial<RLSRule>): Promise<RLSRule> {
    return this.insforge.request('PATCH', `/storage/buckets/${bucketId}/policies/${policyId}`, updates);
  }

  async deleteRLSPolicy(bucketId: string, policyId: string): Promise<void> {
    await this.insforge.request('DELETE', `/storage/buckets/${bucketId}/policies/${policyId}`);
  }

  // Generate RLS policy for multi-tenant isolation
  generateTenantPolicy(bucketId: string, tenantColumn: string = 'business_id'): RLSRule {
    return {
      id: '',
      bucket_id: bucketId,
      policy_name: `tenant_isolation_${bucketId}`,
      definition: `
        CREATE POLICY tenant_isolation ON storage.objects
        USING (bucket_id = '${bucketId}' AND (storage.foldername(name))[1] = current_setting('app.current_business_id'))
        WITH CHECK (bucket_id = '${bucketId}' AND (storage.foldername(name))[1] = current_setting('app.current_business_id'));
      `,
      enabled: true,
    };
  }
}