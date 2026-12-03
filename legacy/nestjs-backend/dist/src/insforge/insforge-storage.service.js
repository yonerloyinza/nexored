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
exports.InsforgeStorageService = void 0;
const common_1 = require("@nestjs/common");
const insforge_service_1 = require("./insforge.service");
let InsforgeStorageService = class InsforgeStorageService {
    constructor(insforge) {
        this.insforge = insforge;
    }
    async createBucket(name, options) {
        return this.insforge.request('POST', '/storage/buckets', { name, ...options });
    }
    async getBucket(name) {
        return this.insforge.request('GET', `/storage/buckets/${name}`);
    }
    async listBuckets() {
        return this.insforge.request('GET', '/storage/buckets');
    }
    async updateBucket(name, options) {
        return this.insforge.request('PATCH', `/storage/buckets/${name}`, options);
    }
    async deleteBucket(name) {
        await this.insforge.request('DELETE', `/storage/buckets/${name}`);
    }
    async uploadFile(options) {
        const formData = new FormData();
        formData.append('file', options.file instanceof Buffer ? new Blob([options.file]) : options.file, options.path);
        if (options.contentType)
            formData.append('contentType', options.contentType);
        if (options.cacheControl)
            formData.append('cacheControl', options.cacheControl);
        if (options.upsert)
            formData.append('upsert', 'true');
        if (options.metadata)
            formData.append('metadata', JSON.stringify(options.metadata));
        return this.insforge.request('POST', `/storage/buckets/${options.bucket}/objects`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    }
    async downloadFile(bucket, path) {
        const response = await fetch(`${this.insforge.getConfig().endpoint}/api/v1/storage/buckets/${bucket}/objects/${path}`, {
            headers: this.insforge.getHeaders(),
        });
        if (!response.ok)
            throw new Error('Download failed');
        return response.blob();
    }
    async deleteFile(bucket, path) {
        await this.insforge.request('DELETE', `/storage/buckets/${bucket}/objects/${path}`);
    }
    async listFiles(bucket, prefix, limit = 100, offset = 0) {
        const params = new URLSearchParams({ limit: limit.toString(), offset: offset.toString() });
        if (prefix)
            params.append('prefix', prefix);
        return this.insforge.request('GET', `/storage/buckets/${bucket}/objects?${params.toString()}`);
    }
    async getFileInfo(bucket, path) {
        return this.insforge.request('GET', `/storage/buckets/${bucket}/objects/${path}`);
    }
    async createSignedUrl(options) {
        return this.insforge.request('POST', `/storage/buckets/${options.bucket}/objects/${options.path}/signed-url`, {
            expires_in: options.expiresIn || 3600,
            method: options.method || 'GET',
        });
    }
    async batchUpload(files) {
        return this.insforge.request('POST', '/storage/batch-upload', { files });
    }
    async batchDelete(bucket, paths) {
        await this.insforge.request('POST', `/storage/buckets/${bucket}/batch-delete`, { paths });
    }
    async createRLSPolicy(bucketId, policy) {
        return this.insforge.request('POST', `/storage/buckets/${bucketId}/policies`, policy);
    }
    async getRLSPolicies(bucketId) {
        return this.insforge.request('GET', `/storage/buckets/${bucketId}/policies`);
    }
    async updateRLSPolicy(bucketId, policyId, updates) {
        return this.insforge.request('PATCH', `/storage/buckets/${bucketId}/policies/${policyId}`, updates);
    }
    async deleteRLSPolicy(bucketId, policyId) {
        await this.insforge.request('DELETE', `/storage/buckets/${bucketId}/policies/${policyId}`);
    }
    generateTenantPolicy(bucketId, tenantColumn = 'business_id') {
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
};
exports.InsforgeStorageService = InsforgeStorageService;
exports.InsforgeStorageService = InsforgeStorageService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [insforge_service_1.InsforgeService])
], InsforgeStorageService);
//# sourceMappingURL=insforge-storage.service.js.map