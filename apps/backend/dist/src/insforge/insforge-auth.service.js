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
exports.InsforgeAuthService = void 0;
const common_1 = require("@nestjs/common");
const insforge_service_1 = require("./insforge.service");
let InsforgeAuthService = class InsforgeAuthService {
    constructor(insforge) {
        this.insforge = insforge;
    }
    async signUp(email, password, metadata) {
        return this.insforge.request('POST', '/auth/signup', {
            email,
            password,
            metadata,
        });
    }
    async signIn(email, password) {
        return this.insforge.request('POST', '/auth/signin', {
            email,
            password,
        });
    }
    async signInWithOtp(phone, code) {
        return this.insforge.request('POST', '/auth/otp/verify', {
            phone,
            code,
        });
    }
    async requestOtp(phone, channel = 'sms') {
        return this.insforge.request('POST', '/auth/otp/request', {
            phone,
            channel,
        });
    }
    async requestMagicLink(email) {
        return this.insforge.request('POST', '/auth/magic-link/request', { email });
    }
    async verifyMagicLink(token) {
        return this.insforge.request('POST', '/auth/magic-link/verify', { token });
    }
    async refreshToken(refreshToken) {
        return this.insforge.request('POST', '/auth/refresh', { refresh_token: refreshToken });
    }
    async signOut(accessToken) {
        await this.insforge.request('POST', '/auth/signout', {}, {
            headers: { 'Authorization': `Bearer ${accessToken}` },
        });
    }
    async getUser(accessToken) {
        return this.insforge.request('GET', '/auth/user', {}, {
            headers: { 'Authorization': `Bearer ${accessToken}` },
        });
    }
    async updateUser(accessToken, data) {
        return this.insforge.request('PATCH', '/auth/user', data, {
            headers: { 'Authorization': `Bearer ${accessToken}` },
        });
    }
    async deleteUser(accessToken) {
        await this.insforge.request('DELETE', '/auth/user', {}, {
            headers: { 'Authorization': `Bearer ${accessToken}` },
        });
    }
    async getProviders() {
        return this.insforge.request('GET', '/auth/providers');
    }
    async configureProvider(providerId, config) {
        return this.insforge.request('PATCH', `/auth/providers/${providerId}`, config);
    }
    async generatePkceChallenge() {
        return this.insforge.request('GET', '/auth/pkce');
    }
    getOAuthUrl(provider, redirectTo, codeChallenge) {
        const params = new URLSearchParams({
            provider,
            redirect_to: redirectTo,
            ...(codeChallenge && { code_challenge: codeChallenge, code_challenge_method: 'S256' }),
        });
        return `${this.insforge.getConfig().endpoint}/auth/oauth/authorize?${params.toString()}`;
    }
};
exports.InsforgeAuthService = InsforgeAuthService;
exports.InsforgeAuthService = InsforgeAuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [insforge_service_1.InsforgeService])
], InsforgeAuthService);
//# sourceMappingURL=insforge-auth.service.js.map