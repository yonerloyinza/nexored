import { HealthCheckService, HealthCheckResult } from '@nestjs/terminus';
import { PrismaHealthIndicator } from './prisma.health';
export declare class HealthController {
    private health;
    private prismaHealth;
    constructor(health: HealthCheckService, prismaHealth: PrismaHealthIndicator);
    check(): Promise<HealthCheckResult>;
    ready(): Promise<HealthCheckResult>;
    live(): Promise<HealthCheckResult>;
}
