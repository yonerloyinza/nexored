import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export interface InsforgeConfig {
    endpoint: string;
    apiKey: string;
    projectId: string;
}
export declare class InsforgeService implements OnModuleInit {
    private configService;
    private config;
    private baseUrl;
    constructor(configService: ConfigService);
    onModuleInit(): void;
    getConfig(): InsforgeConfig;
    getHeaders(): Record<string, string>;
    request<T>(method: string, path: string, data?: any, options?: {
        headers?: Record<string, string>;
    }): Promise<T>;
    healthCheck(): Promise<{
        status: string;
    }>;
    getProject(): Promise<any>;
}
