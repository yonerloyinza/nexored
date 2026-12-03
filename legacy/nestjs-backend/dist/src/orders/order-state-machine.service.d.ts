import { PrismaService } from '../prisma/prisma.service';
import { OrderStatus, Role, OrderDeliveryType } from '@prisma/client';
declare enum ScanType {
    PICKUP = "PICKUP",
    DELIVERY = "DELIVERY"
}
export declare class OrderStateMachine {
    private prisma;
    constructor(prisma: PrismaService);
    transition(orderId: string, toStatus: OrderStatus, actor: {
        id: string;
        role: Role;
    }, options?: {
        note?: string;
        metadata?: Record<string, any>;
        deviceTimestamp?: Date;
        scanType?: ScanType;
    }): Promise<{
        order: any;
        event: any;
    }>;
    scanQr(orderId: string, scanType: ScanType, actor: {
        id: string;
        role: Role;
    }, qrToken: string, location?: {
        lat: number;
        lng: number;
    }): Promise<{
        order: any;
        event: any;
    }>;
    payAtCounter(orderId: string, actor: {
        id: string;
        role: Role;
    }, paymentData: {
        paymentMethod: 'CASH' | 'CARD' | 'TRANSFER' | 'WALLET' | 'COD';
        amountReceived: number;
    }): Promise<{
        order: any;
        event: any;
    }>;
    cancel(orderId: string, actor: {
        id: string;
        role: Role;
    }, reason: string): Promise<{
        order: any;
        event: any;
    }>;
    expire(orderId: string): Promise<{
        order: any;
        event: any;
    } | {
        message: string;
    }>;
    private findTransition;
    private getTimestampFields;
    private handleSideEffects;
    private releaseStock;
    private handleCommission;
    private handleCourierCashCollection;
    getValidTransitions(currentStatus: OrderStatus, actorRole: Role, deliveryType: OrderDeliveryType): OrderStatus[];
}
export {};
