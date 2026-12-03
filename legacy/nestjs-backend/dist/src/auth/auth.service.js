"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("../prisma/prisma.service");
const insforge_auth_service_1 = require("../insforge/insforge-auth.service");
const uuid_1 = require("uuid");
let AuthService = class AuthService {
    constructor(prisma, jwtService, configService, insforgeAuth) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
        this.insforgeAuth = insforgeAuth;
    }
    async login(dto) {
        try {
            const session = await this.insforgeAuth.signIn(dto.identifier, dto.password);
            const user = await this.syncUserFromInsforge(session.user);
            const tokens = await this.generateTokens(user);
            await this.storeRefreshToken(user.id, tokens.refreshToken);
            const memberships = await this.prisma.businessMember.findMany({
                where: { user_id: user.id, status: 'ACTIVE' },
                include: { business: true },
            });
            return {
                user: {
                    id: user.id,
                    email: user.email,
                    fullName: user.full_name,
                    avatarUrl: user.avatar_url,
                    businessMemberships: memberships.map((m) => ({
                        businessId: m.business_id,
                        businessName: m.business.name,
                        businessSlug: m.business.slug,
                        role: m.role,
                        status: m.status,
                        currencyList: m.business.currency_list,
                    })),
                },
                tokens,
            };
        }
        catch (insforgeError) {
            return this.localLogin(dto);
        }
    }
    async localLogin(dto) {
        const user = await this.prisma.user.findFirst({
            where: {
                OR: [
                    { email: dto.identifier.toLowerCase() },
                    { phone: dto.identifier },
                ],
            },
        });
        if (!user || !user.password_hash) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!user.is_active) {
            throw new common_1.UnauthorizedException('Account is deactivated');
        }
        const isValid = await this.verifyPassword(user.password_hash, dto.password);
        if (!isValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const tokens = await this.generateTokens(user);
        await this.storeRefreshToken(user.id, tokens.refreshToken);
        const memberships = await this.prisma.businessMember.findMany({
            where: { user_id: user.id, status: 'ACTIVE' },
            include: { business: true },
        });
        return {
            user: {
                id: user.id,
                email: user.email,
                fullName: user.full_name,
                avatarUrl: user.avatar_url,
                businessMemberships: memberships.map((m) => ({
                    businessId: m.business_id,
                    businessName: m.business.name,
                    businessSlug: m.business.slug,
                    role: m.role,
                    status: m.status,
                    currencyList: m.business.currency_list,
                })),
            },
            tokens,
        };
    }
    async refresh(refreshToken) {
        try {
            const session = await this.insforgeAuth.refreshToken(refreshToken);
            const user = await this.prisma.user.findUnique({
                where: { email: session.user.email },
            });
            if (!user) {
                throw new common_1.UnauthorizedException('User not found');
            }
            await this.prisma.refreshToken.updateMany({
                where: { user_id: user.id, revoked_at: null },
                data: { revoked_at: new Date() },
            });
            const tokens = await this.generateTokens(user);
            await this.storeRefreshToken(user.id, tokens.refreshToken);
            return tokens;
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid or expired refresh token');
        }
    }
    async logout(userId, refreshToken) {
        if (refreshToken) {
            await this.prisma.refreshToken.updateMany({
                where: { user_id: userId, revoked_at: null },
                data: { revoked_at: new Date() },
            });
        }
    }
    async requestOtp(phoneOrEmail, purpose) {
        const recentRequests = await this.prisma.otpVerification.count({
            where: {
                phone: phoneOrEmail,
                created_at: { gt: new Date(Date.now() - 60000) },
            },
        });
        if (recentRequests >= 5) {
            throw new common_1.BadRequestException('Too many requests. Please wait before requesting another code.');
        }
        try {
            const result = await this.insforgeAuth.requestOtp(phoneOrEmail, 'sms');
            return { expiresIn: result.expires_in || 300 };
        }
        catch (error) {
            return this.generateLocalOtp(phoneOrEmail, purpose);
        }
    }
    async verifyOtp(phoneOrEmail, code, purpose) {
        try {
            const session = await this.insforgeAuth.signInWithOtp(phoneOrEmail, code);
            const user = await this.syncUserFromInsforge(session.user);
            const accessToken = this.jwtService.sign({ sub: user.id, email: user.email, phone: user.phone, purpose }, { expiresIn: '1h' });
            return { accessToken, user: { id: user.id, email: user.email, phone: user.phone } };
        }
        catch (error) {
            return this.verifyLocalOtp(phoneOrEmail, code, purpose);
        }
    }
    async requestMagicLink(email) {
        return this.insforgeAuth.requestMagicLink(email);
    }
    async verifyMagicLink(token) {
        try {
            const session = await this.insforgeAuth.verifyMagicLink(token);
            const user = await this.syncUserFromInsforge(session.user);
            const accessToken = this.jwtService.sign({ sub: user.id, email: user.email, phone: user.phone, purpose: 'magic_link' }, { expiresIn: '1h' });
            return { accessToken, user: { id: user.id, email: user.email, phone: user.phone } };
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid or expired magic link');
        }
    }
    async syncUserFromInsforge(insforgeUser) {
        let user = await this.prisma.user.findUnique({
            where: { email: insforgeUser.email },
        });
        if (!user) {
            user = await this.prisma.user.create({
                data: {
                    id: insforgeUser.id || (0, uuid_1.v4)(),
                    email: insforgeUser.email,
                    phone: insforgeUser.phone,
                    full_name: insforgeUser.full_name || insforgeUser.email?.split('@')[0] || 'User',
                    avatar_url: insforgeUser.avatar_url,
                    is_active: true,
                },
            });
        }
        else {
            user = await this.prisma.user.update({
                where: { id: user.id },
                data: {
                    email: insforgeUser.email,
                    phone: insforgeUser.phone,
                    full_name: insforgeUser.full_name || user.full_name,
                    avatar_url: insforgeUser.avatar_url || user.avatar_url,
                },
            });
        }
        return user;
    }
    async generateLocalOtp(phoneOrEmail, purpose) {
        const code = Math.floor(1000 + Math.random() * 9000).toString();
        const codeHash = await this.hashPassword(code);
        await this.prisma.otpVerification.create({
            data: {
                phone: phoneOrEmail,
                code_hash: codeHash,
                purpose,
                expires_at: new Date(Date.now() + 5 * 60 * 1000),
            },
        });
        console.log(`[DEV] OTP for ${phoneOrEmail} (${purpose}): ${code}`);
        return { expiresIn: 300 };
    }
    async verifyLocalOtp(phoneOrEmail, code, purpose) {
        const otp = await this.prisma.otpVerification.findFirst({
            where: {
                phone: phoneOrEmail,
                purpose,
                verified_at: null,
                expires_at: { gt: new Date() },
            },
            orderBy: { created_at: 'desc' },
        });
        if (!otp) {
            throw new common_1.UnauthorizedException('Invalid or expired code');
        }
        if (otp.attempts >= otp.max_attempts) {
            throw new common_1.UnauthorizedException('Too many attempts. Request a new code.');
        }
        const isValid = await this.verifyPassword(otp.code_hash, code);
        if (!isValid) {
            await this.prisma.otpVerification.update({
                where: { id: otp.id },
                data: { attempts: { increment: 1 } },
            });
            throw new common_1.UnauthorizedException('Invalid code');
        }
        await this.prisma.otpVerification.update({
            where: { id: otp.id },
            data: { verified_at: new Date() },
        });
        let user = await this.prisma.user.findFirst({
            where: { OR: [{ email: phoneOrEmail }, { phone: phoneOrEmail }] },
        });
        if (!user) {
            user = await this.prisma.user.create({
                data: { email: phoneOrEmail.includes('@') ? phoneOrEmail : undefined, phone: phoneOrEmail.includes('@') ? undefined : phoneOrEmail, full_name: `User ${phoneOrEmail.slice(-4)}` },
            });
        }
        const accessToken = this.jwtService.sign({ sub: user.id, email: user.email, phone: user.phone, purpose }, { expiresIn: '1h' });
        return { accessToken, user: { id: user.id, email: user.email, phone: user.phone } };
    }
    async generateTokens(user) {
        const payload = { sub: user.id, email: user.email, phone: user.phone };
        const accessToken = this.jwtService.sign(payload);
        const refreshToken = this.jwtService.sign(payload, {
            expiresIn: this.configService.get('JWT_REFRESH_TTL') || '7d',
        });
        return { accessToken, refreshToken };
    }
    async storeRefreshToken(userId, refreshToken) {
        const tokenHash = await this.hashPassword(refreshToken);
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        await this.prisma.refreshToken.create({
            data: {
                user_id: userId,
                token_hash: tokenHash,
                expires_at: expiresAt,
            },
        });
    }
    async hashPassword(password) {
        const argon2 = await Promise.resolve().then(() => require('argon2'));
        return argon2.hash(password);
    }
    async verifyPassword(hash, password) {
        const argon2 = await Promise.resolve().then(() => require('argon2'));
        return argon2.verify(hash, password);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService,
        insforge_auth_service_1.InsforgeAuthService])
], AuthService);
//# sourceMappingURL=auth.service.js.map