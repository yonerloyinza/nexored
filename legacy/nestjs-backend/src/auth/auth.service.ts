import { Injectable, UnauthorizedException, ConflictException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { InsforgeAuthService } from '../insforge/insforge-auth.service';
import { v4 as uuidv4 } from 'uuid';

interface LoginDto {
  identifier: string;
  password: string;
  rememberMe?: boolean;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private insforgeAuth: InsforgeAuthService,
  ) {}

  async login(dto: LoginDto): Promise<{ user: any; tokens: TokenPair }> {
    // Try InsForge Auth first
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
    } catch (insforgeError) {
      // Fallback to local database authentication
      return this.localLogin(dto);
    }
  }

  private async localLogin(dto: LoginDto): Promise<{ user: any; tokens: TokenPair }> {
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email: dto.identifier.toLowerCase() },
          { phone: dto.identifier },
        ],
      },
    });

    if (!user || !user.password_hash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.is_active) {
      throw new UnauthorizedException('Account is deactivated');
    }

    const isValid = await this.verifyPassword(user.password_hash, dto.password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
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

  async refresh(refreshToken: string): Promise<TokenPair> {
    try {
      // Verify with InsForge
      const session = await this.insforgeAuth.refreshToken(refreshToken);

      // Find local user
      const user = await this.prisma.user.findUnique({
        where: { email: session.user.email },
      });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      // Rotate refresh token
      await this.prisma.refreshToken.updateMany({
        where: { user_id: user.id, revoked_at: null },
        data: { revoked_at: new Date() },
      });

      const tokens = await this.generateTokens(user);
      await this.storeRefreshToken(user.id, tokens.refreshToken);

      return tokens;
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  async logout(userId: string, refreshToken?: string): Promise<void> {
    if (refreshToken) {
      await this.prisma.refreshToken.updateMany({
        where: { user_id: userId, revoked_at: null },
        data: { revoked_at: new Date() },
      });
    }
  }

  // ============================================
  // OTP via Email (InsForge Auth)
  // ============================================

  async requestOtp(phoneOrEmail: string, purpose: 'login' | 'history_access' | 'phone_change'): Promise<{ expiresIn: number }> {
    // Rate limiting: max 5 requests per minute
    const recentRequests = await this.prisma.otpVerification.count({
      where: {
        phone: phoneOrEmail,
        created_at: { gt: new Date(Date.now() - 60000) },
      },
    });

    if (recentRequests >= 5) {
      throw new BadRequestException('Too many requests. Please wait before requesting another code.');
    }

    // Use InsForge Auth OTP
    try {
      const result = await this.insforgeAuth.requestOtp(phoneOrEmail, 'sms');
      return { expiresIn: result.expires_in || 300 };
    } catch (error) {
      // Fallback: generate local OTP
      return this.generateLocalOtp(phoneOrEmail, purpose);
    }
  }

  async verifyOtp(phoneOrEmail: string, code: string, purpose: 'login' | 'history_access' | 'phone_change'): Promise<{ accessToken: string; user: any }> {
    try {
      // Verify with InsForge
      const session = await this.insforgeAuth.signInWithOtp(phoneOrEmail, code);

      // Sync user
      const user = await this.syncUserFromInsforge(session.user);

      const accessToken = this.jwtService.sign(
        { sub: user.id, email: user.email, phone: user.phone, purpose },
        { expiresIn: '1h' },
      );

      return { accessToken, user: { id: user.id, email: user.email, phone: user.phone } };
    } catch (error) {
      // Fallback: verify local OTP
      return this.verifyLocalOtp(phoneOrEmail, code, purpose);
    }
  }

  // ============================================
  // Magic Link (InsForge Auth)
  // ============================================

  async requestMagicLink(email: string): Promise<{ message: string }> {
    return this.insforgeAuth.requestMagicLink(email);
  }

  async verifyMagicLink(token: string): Promise<{ accessToken: string; user: any }> {
    try {
      const session = await this.insforgeAuth.verifyMagicLink(token);
      const user = await this.syncUserFromInsforge(session.user);

      const accessToken = this.jwtService.sign(
        { sub: user.id, email: user.email, phone: user.phone, purpose: 'magic_link' },
        { expiresIn: '1h' },
      );

      return { accessToken, user: { id: user.id, email: user.email, phone: user.phone } };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired magic link');
    }
  }

  // ============================================
  // User Sync (InsForge → Local DB)
  // ============================================

  private async syncUserFromInsforge(insforgeUser: any): Promise<any> {
    // Check if user exists locally
    let user = await this.prisma.user.findUnique({
      where: { email: insforgeUser.email },
    });

    if (!user) {
      // Create local user from InsForge data
      user = await this.prisma.user.create({
        data: {
          id: insforgeUser.id || uuidv4(),
          email: insforgeUser.email,
          phone: insforgeUser.phone,
          full_name: insforgeUser.full_name || insforgeUser.email?.split('@')[0] || 'User',
          avatar_url: insforgeUser.avatar_url,
          is_active: true,
        },
      });
    } else {
      // Update local user with InsForge data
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

  // ============================================
  // Local OTP Fallback
  // ============================================

  private async generateLocalOtp(phoneOrEmail: string, purpose: string): Promise<{ expiresIn: number }> {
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

    // TODO: Send via email (SMTP)
    console.log(`[DEV] OTP for ${phoneOrEmail} (${purpose}): ${code}`);

    return { expiresIn: 300 };
  }

  private async verifyLocalOtp(phoneOrEmail: string, code: string, purpose: string): Promise<{ accessToken: string; user: any }> {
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
      throw new UnauthorizedException('Invalid or expired code');
    }

    if (otp.attempts >= otp.max_attempts) {
      throw new UnauthorizedException('Too many attempts. Request a new code.');
    }

    const isValid = await this.verifyPassword(otp.code_hash, code);
    if (!isValid) {
      await this.prisma.otpVerification.update({
        where: { id: otp.id },
        data: { attempts: { increment: 1 } },
      });
      throw new UnauthorizedException('Invalid code');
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

    const accessToken = this.jwtService.sign(
      { sub: user.id, email: user.email, phone: user.phone, purpose },
      { expiresIn: '1h' },
    );

    return { accessToken, user: { id: user.id, email: user.email, phone: user.phone } };
  }

  // ============================================
  // Helpers
  // ============================================

  private async generateTokens(user: any): Promise<TokenPair> {
    const payload = { sub: user.id, email: user.email, phone: user.phone };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: this.configService.get<string>('JWT_REFRESH_TTL') || '7d',
    });

    return { accessToken, refreshToken };
  }

  private async storeRefreshToken(userId: string, refreshToken: string): Promise<void> {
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

  private async hashPassword(password: string): Promise<string> {
    const argon2 = await import('argon2');
    return argon2.hash(password);
  }

  private async verifyPassword(hash: string, password: string): Promise<boolean> {
    const argon2 = await import('argon2');
    return argon2.verify(hash, password);
  }
}
