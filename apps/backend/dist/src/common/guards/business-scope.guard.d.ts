import { CanActivate, ExecutionContext } from '@nestjs/common';
import { PrismaExtension } from '../../prisma/prisma.extension';
export declare class BusinessScopeGuard implements CanActivate {
    private prismaExtension;
    private readonly logger;
    constructor(prismaExtension: PrismaExtension);
    canActivate(context: ExecutionContext): boolean;
}
