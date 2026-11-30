import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class CacheService implements OnModuleInit {
    private configService;
    private redis;
    private ttl;
    constructor(configService: ConfigService);
    onModuleInit(): void;
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: any, ttl?: number): Promise<void>;
    del(key: string): Promise<void>;
    delPattern(pattern: string): Promise<void>;
    invalidateBusinessCache(businessId: string): Promise<void>;
    invalidateOrderCache(orderId: string): Promise<void>;
    getOrSet<T>(key: string, factory: () => Promise<T>, ttl?: number): Promise<T>;
}
