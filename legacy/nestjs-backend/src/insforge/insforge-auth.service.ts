import { Injectable } from '@nestjs/common';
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

@Injectable()
export class InsforgeAuthService {
  constructor(private insforge: InsforgeService) {}

  // Sign up with email/password
  async signUp(email: string, password: string, metadata?: Record<string, any>): Promise<InsforgeSession> {
    return this.insforge.request('POST', '/auth/signup', {
      email,
      password,
      metadata,
    });
  }

  // Sign in with email/password
  async signIn(email: string, password: string): Promise<InsforgeSession> {
    return this.insforge.request('POST', '/auth/signin', {
      email,
      password,
    });
  }

  // Sign in with phone/OTP
  async signInWithOtp(phone: string, code: string): Promise<InsforgeSession> {
    return this.insforge.request('POST', '/auth/otp/verify', {
      phone,
      code,
    });
  }

  // Request OTP
  async requestOtp(phone: string, channel: 'sms' | 'whatsapp' = 'sms'): Promise<{ expires_in: number }> {
    return this.insforge.request('POST', '/auth/otp/request', {
      phone,
      channel,
    });
  }

  // Magic link authentication
  async requestMagicLink(email: string): Promise<{ message: string }> {
    return this.insforge.request('POST', '/auth/magic-link/request', { email });
  }

  async verifyMagicLink(token: string): Promise<InsforgeSession> {
    return this.insforge.request('POST', '/auth/magic-link/verify', { token });
  }

  // Refresh token
  async refreshToken(refreshToken: string): Promise<InsforgeSession> {
    return this.insforge.request('POST', '/auth/refresh', { refresh_token: refreshToken });
  }

  // Sign out
  async signOut(accessToken: string): Promise<void> {
    await this.insforge.request('POST', '/auth/signout', {}, {
      headers: { 'Authorization': `Bearer ${accessToken}` },
    });
  }

  // Get current user
  async getUser(accessToken: string): Promise<InsforgeUser> {
    return this.insforge.request('GET', '/auth/user', {}, {
      headers: { 'Authorization': `Bearer ${accessToken}` },
    });
  }

  // Update user profile
  async updateUser(accessToken: string, data: Partial<InsforgeUser>): Promise<InsforgeUser> {
    return this.insforge.request('PATCH', '/auth/user', data, {
      headers: { 'Authorization': `Bearer ${accessToken}` },
    });
  }

  // Delete user account
  async deleteUser(accessToken: string): Promise<void> {
    await this.insforge.request('DELETE', '/auth/user', {}, {
      headers: { 'Authorization': `Bearer ${accessToken}` },
    });
  }

  // List enabled auth providers
  async getProviders(): Promise<AuthProvider[]> {
    return this.insforge.request('GET', '/auth/providers');
  }

  // Enable/configure provider (admin)
  async configureProvider(providerId: string, config: Record<string, any>): Promise<AuthProvider> {
    return this.insforge.request('PATCH', `/auth/providers/${providerId}`, config);
  }

  // Generate PKCE challenge for OAuth
  async generatePkceChallenge(): Promise<{ code_verifier: string; code_challenge: string }> {
    return this.insforge.request('GET', '/auth/pkce');
  }

  // OAuth authorization URL
  getOAuthUrl(provider: string, redirectTo: string, codeChallenge?: string): string {
    const params = new URLSearchParams({
      provider,
      redirect_to: redirectTo,
      ...(codeChallenge && { code_challenge: codeChallenge, code_challenge_method: 'S256' }),
    });
    return `${this.insforge.getConfig().endpoint}/auth/oauth/authorize?${params.toString()}`;
  }
}