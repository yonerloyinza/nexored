import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private configService;
    private prisma;
    constructor(configService: ConfigService, prisma: PrismaService);
    validate(payload: any): Promise<{
        id: string;
        email: string | null;
        phone: string | null;
        fullName: string;
        avatarUrl: string | null;
        businessMemberships: {
            businessId: string;
            businessName: string;
            businessSlug: string;
            role: import("@prisma/client").$Enums.Role;
            status: import("@prisma/client").$Enums.BusinessMemberStatus;
            currencyList: import("@prisma/client").$Enums.Currency[];
        }[];
    }>;
}
export {};
