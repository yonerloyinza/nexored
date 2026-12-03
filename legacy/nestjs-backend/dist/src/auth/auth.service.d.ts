import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { InsforgeAuthService } from '../insforge/insforge-auth.service';
interface LoginDto {
    identifier: string;
    password: string;
    rememberMe?: boolean;
}
export interface TokenPair {
    accessToken: string;
    refreshToken: string;
}
export declare class AuthService {
    private prisma;
    private jwtService;
    private configService;
    private insforgeAuth;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService, insforgeAuth: InsforgeAuthService);
    login(dto: LoginDto): Promise<{
        user: any;
        tokens: TokenPair;
    }>;
    private localLogin;
    refresh(refreshToken: string): Promise<TokenPair>;
    logout(userId: string, refreshToken?: string): Promise<void>;
    requestOtp(phoneOrEmail: string, purpose: 'login' | 'history_access' | 'phone_change'): Promise<{
        expiresIn: number;
    }>;
    verifyOtp(phoneOrEmail: string, code: string, purpose: 'login' | 'history_access' | 'phone_change'): Promise<{
        accessToken: string;
        user: any;
    }>;
    requestMagicLink(email: string): Promise<{
        message: string;
    }>;
    verifyMagicLink(token: string): Promise<{
        accessToken: string;
        user: any;
    }>;
    private syncUserFromInsforge;
    private generateLocalOtp;
    private verifyLocalOtp;
    private generateTokens;
    private storeRefreshToken;
    private hashPassword;
    private verifyPassword;
}
export {};
