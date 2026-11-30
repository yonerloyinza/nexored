import { PrismaService } from '../prisma/prisma.service';
import { HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';
export declare class PrismaHealthIndicator extends HealthIndicator {
    private prisma;
    constructor(prisma: PrismaService);
    pingCheck(key: string): Promise<HealthIndicatorResult>;
}
