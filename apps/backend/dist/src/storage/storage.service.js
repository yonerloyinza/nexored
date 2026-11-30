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
exports.StorageService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const sharp = require("sharp");
const uuid_1 = require("uuid");
const insforge_storage_service_1 = require("../insforge/insforge-storage.service");
let StorageService = class StorageService {
    constructor(configService, insforgeStorage) {
        this.configService = configService;
        this.insforgeStorage = insforgeStorage;
        this.useInsforge = this.configService.get('USE_INSFORGE_STORAGE') === 'true';
        const endpoint = this.configService.get('S3_ENDPOINT') || 'http://localhost:9000';
        const region = this.configService.get('S3_REGION') || 'us-east-1';
        const accessKeyId = this.configService.get('S3_ACCESS_KEY') || 'nexored';
        const secretAccessKey = this.configService.get('S3_SECRET_KEY') || 'nexored-secret';
        this.bucket = this.configService.get('S3_BUCKET') || 'nexored';
        this.publicUrl = this.configService.get('S3_PUBLIC_URL') || `http://localhost:9000/${this.bucket}`;
        this.ensureBucket().catch(() => { });
        this.s3Client = new client_s3_1.S3Client({
            endpoint,
            region,
            credentials: { accessKeyId, secretAccessKey },
            forcePathStyle: true,
        });
    }
    async ensureBucket() {
        try {
            const { HeadBucketCommand } = await Promise.resolve().then(() => require('@aws-sdk/client-s3'));
            await this.s3Client.send(new HeadBucketCommand({ Bucket: this.bucket }));
        }
        catch {
            try {
                const { CreateBucketCommand } = await Promise.resolve().then(() => require('@aws-sdk/client-s3'));
                await this.s3Client.send(new CreateBucketCommand({ Bucket: this.bucket }));
            }
            catch {
            }
        }
    }
    async uploadImage(file, folder = 'items') {
        const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        if (!allowedMimes.includes(file.mimetype)) {
            throw new common_1.BadRequestException('Invalid image format. Allowed: JPEG, PNG, WebP, GIF');
        }
        const webpBuffer = await sharp(file.buffer)
            .webp({ quality: 80, effort: 4 })
            .resize(1200, 1200, { fit: 'inside', withoutEnlargement: true })
            .toBuffer();
        const key = `${folder}/${(0, uuid_1.v4)()}.webp`;
        if (this.useInsforge) {
            const result = await this.insforgeStorage.uploadFile({
                bucket: this.bucket,
                path: key,
                file: webpBuffer,
                contentType: 'image/webp',
                cacheControl: 'public, max-age=31536000, immutable',
            });
            return `${this.publicUrl}/${result.name}`;
        }
        await this.s3Client.send(new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: webpBuffer,
            ContentType: 'image/webp',
            CacheControl: 'public, max-age=31536000, immutable',
        }));
        return `${this.publicUrl}/${key}`;
    }
    async uploadDocument(file, folder = 'documents') {
        const allowedMimes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
        if (!allowedMimes.includes(file.mimetype)) {
            throw new common_1.BadRequestException('Invalid document format. Allowed: PDF, JPEG, PNG, WebP');
        }
        const key = `${folder}/${(0, uuid_1.v4)()}-${file.originalname}`;
        if (this.useInsforge) {
            const result = await this.insforgeStorage.uploadFile({
                bucket: this.bucket,
                path: key,
                file: file.buffer,
                contentType: file.mimetype,
                cacheControl: 'public, max-age=31536000, immutable',
            });
            return `${this.publicUrl}/${result.name}`;
        }
        await this.s3Client.send(new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: file.buffer,
            ContentType: file.mimetype,
            CacheControl: 'public, max-age=31536000, immutable',
        }));
        return `${this.publicUrl}/${key}`;
    }
    async uploadChatImage(file) {
        const webpBuffer = await sharp(file.buffer)
            .webp({ quality: 70, effort: 4 })
            .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
            .toBuffer();
        const key = `chat/${(0, uuid_1.v4)()}.webp`;
        if (this.useInsforge) {
            const result = await this.insforgeStorage.uploadFile({
                bucket: this.bucket,
                path: key,
                file: webpBuffer,
                contentType: 'image/webp',
                cacheControl: 'public, max-age=31536000, immutable',
            });
            return `${this.publicUrl}/${result.name}`;
        }
        await this.s3Client.send(new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: webpBuffer,
            ContentType: 'image/webp',
            CacheControl: 'public, max-age=31536000, immutable',
        }));
        return `${this.publicUrl}/${key}`;
    }
    async uploadTicketPdf(pdfBuffer, orderId) {
        const key = `tickets/${orderId}.pdf`;
        if (this.useInsforge) {
            const result = await this.insforgeStorage.uploadFile({
                bucket: this.bucket,
                path: key,
                file: pdfBuffer,
                contentType: 'application/pdf',
                cacheControl: 'private, max-age=3600',
            });
            return `${this.publicUrl}/${result.name}`;
        }
        await this.s3Client.send(new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: pdfBuffer,
            ContentType: 'application/pdf',
            CacheControl: 'private, max-age=3600',
        }));
        return `${this.publicUrl}/${key}`;
    }
    async getSignedUrl(key, expiresIn = 3600) {
        if (this.useInsforge) {
            const result = await this.insforgeStorage.createSignedUrl({
                bucket: this.bucket,
                path: key,
                expiresIn,
            });
            return result.signedUrl;
        }
        const command = new client_s3_1.GetObjectCommand({ Bucket: this.bucket, Key: key });
        return (0, s3_request_presigner_1.getSignedUrl)(this.s3Client, command, { expiresIn });
    }
    async deleteFile(key) {
        if (this.useInsforge) {
            await this.insforgeStorage.deleteFile(this.bucket, key);
            return;
        }
        await this.s3Client.send(new client_s3_1.DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
    }
    extractKey(url) {
        const base = `${this.publicUrl}/`;
        if (url.startsWith(base)) {
            return url.slice(base.length);
        }
        return url;
    }
};
exports.StorageService = StorageService;
exports.StorageService = StorageService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        insforge_storage_service_1.InsforgeStorageService])
], StorageService);
//# sourceMappingURL=storage.service.js.map