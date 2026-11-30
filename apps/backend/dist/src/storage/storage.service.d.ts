import { ConfigService } from '@nestjs/config';
import { InsforgeStorageService } from '../insforge/insforge-storage.service';
export declare class StorageService {
    private configService;
    private insforgeStorage;
    private s3Client;
    private bucket;
    private publicUrl;
    private useInsforge;
    constructor(configService: ConfigService, insforgeStorage: InsforgeStorageService);
    private ensureBucket;
    uploadImage(file: Express.Multer.File, folder?: string): Promise<string>;
    uploadDocument(file: Express.Multer.File, folder?: string): Promise<string>;
    uploadChatImage(file: Express.Multer.File): Promise<string>;
    uploadTicketPdf(pdfBuffer: Buffer, orderId: string): Promise<string>;
    getSignedUrl(key: string, expiresIn?: number): Promise<string>;
    deleteFile(key: string): Promise<void>;
    extractKey(url: string): string;
}
