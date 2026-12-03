import { Request, Response } from 'express';
import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(dto: {
        identifier: string;
        password: string;
        rememberMe?: boolean;
    }, req: Request, res: Response): Promise<{
        user: any;
        tokens: import("./auth.service").TokenPair;
    }>;
    refresh(req: Request, res: Response): Promise<{
        accessToken: string;
    }>;
    logout(userId: string, req: Request, res: Response): Promise<{
        message: string;
    }>;
    requestOtp(dto: {
        phone: string;
        purpose: 'login' | 'history_access' | 'phone_change';
    }): Promise<{
        expiresIn: number;
    }>;
    verifyOtp(dto: {
        phone: string;
        code: string;
        purpose: 'login' | 'history_access' | 'phone_change';
    }): Promise<{
        accessToken: string;
        user: any;
    }>;
    me(user: any): Promise<any>;
}
