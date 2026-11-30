import { StorageService } from './storage.service';
export declare class StorageController {
    private storageService;
    constructor(storageService: StorageService);
    uploadImage(businessId: string, file: Express.Multer.File): Promise<{
        url: string;
    }>;
    uploadDocument(businessId: string, file: Express.Multer.File): Promise<{
        url: string;
    }>;
    uploadChatImage(businessId: string, file: Express.Multer.File): Promise<{
        url: string;
    }>;
}
