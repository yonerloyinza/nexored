import { ConfigService } from '@nestjs/config';
import { StorageService } from '../storage/storage.service';
export declare class PdfService {
    private configService;
    private storageService;
    constructor(configService: ConfigService, storageService: StorageService);
    generateTicketPdf(data: {
        orderId: string;
        businessName: string;
        businessAddress?: string;
        businessPhone?: string;
        customerName?: string;
        customerPhone: string;
        items: {
            name: string;
            quantity: number;
            unitPrice: number;
            totalPrice: number;
            currency: string;
        }[];
        finalPrice: number;
        currency: string;
        qrToken: string;
        createdAt: Date;
        expiresAt: Date;
        deliveryType: string;
        deliveryAddress?: string;
    }): Promise<string>;
}
