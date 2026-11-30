import { InsforgeService } from './insforge.service';
export interface InsforgeUser {
    id: string;
    email?: string;
    phone?: string;
    full_name?: string;
    avatar_url?: string;
    created_at: string;
    updated_at: string;
    metadata?: Record<string, any>;
}
export interface InsforgeSession {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    token_type: string;
    user: InsforgeUser;
}
export interface AuthProvider {
    id: string;
    name: string;
    type: 'oauth' | 'email' | 'phone' | 'magic_link';
    enabled: boolean;
    config?: Record<string, any>;
}
export declare class InsforgeAuthService {
    private insforge;
    constructor(insforge: InsforgeService);
    signUp(email: string, password: string, metadata?: Record<string, any>): Promise<InsforgeSession>;
    signIn(email: string, password: string): Promise<InsforgeSession>;
    signInWithOtp(phone: string, code: string): Promise<InsforgeSession>;
    requestOtp(phone: string, channel?: 'sms' | 'whatsapp'): Promise<{
        expires_in: number;
    }>;
    requestMagicLink(email: string): Promise<{
        message: string;
    }>;
    verifyMagicLink(token: string): Promise<InsforgeSession>;
    refreshToken(refreshToken: string): Promise<InsforgeSession>;
    signOut(accessToken: string): Promise<void>;
    getUser(accessToken: string): Promise<InsforgeUser>;
    updateUser(accessToken: string, data: Partial<InsforgeUser>): Promise<InsforgeUser>;
    deleteUser(accessToken: string): Promise<void>;
    getProviders(): Promise<AuthProvider[]>;
    configureProvider(providerId: string, config: Record<string, any>): Promise<AuthProvider>;
    generatePkceChallenge(): Promise<{
        code_verifier: string;
        code_challenge: string;
    }>;
    getOAuthUrl(provider: string, redirectTo: string, codeChallenge?: string): string;
}
