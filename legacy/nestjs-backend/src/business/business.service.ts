import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Role, BusinessMemberStatus, Currency } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class BusinessService {
  constructor(private prisma: PrismaService) {}

  async findMyBusinesses(userId: string) {
    const memberships = await this.prisma.businessMember.findMany({
      where: { user_id: userId, status: 'ACTIVE' },
      include: { business: true },
      orderBy: { joined_at: 'desc' },
    });

    return memberships.map((m) => ({
      ...m.business,
      myRole: m.role,
      myStatus: m.status,
    }));
  }

  async findById(businessId: string) {
    const business = await this.prisma.business.findUnique({
      where: { id: businessId },
    });

    if (!business) {
      throw new NotFoundException('Business not found');
    }

    return business;
  }

  async findBySlug(slug: string) {
    const business = await this.prisma.business.findUnique({
      where: { slug },
    });

    if (!business) {
      throw new NotFoundException('Business not found');
    }

    return business;
  }

  async create(userId: string, data: {
    name: string;
    slug: string;
    currencyList?: Currency[];
    defaultTtlMinutes?: number;
    guaranteeDays?: number;
  }) {
    // Check slug uniqueness
    const existing = await this.prisma.business.findUnique({ where: { slug: data.slug } });
    if (existing) {
      throw new ConflictException('Slug already taken');
    }

    // Generate referral code for business
    const referralCode = this.generateReferralCode(data.name);

    return this.prisma.$transaction(async (tx) => {
      const business = await tx.business.create({
        data: {
          name: data.name,
          slug: data.slug,
          currency_list: data.currencyList || [Currency.CUP],
          default_ttl_minutes: data.defaultTtlMinutes || 120,
          guarantee_days: data.guaranteeDays || 7,
        },
      });

      // Add creator as OWNER
      await tx.businessMember.create({
        data: {
          business_id: business.id,
          user_id: userId,
          role: Role.OWNER,
          status: BusinessMemberStatus.ACTIVE,
        },
      });

      // Create default wallets for owner in each currency
      for (const currency of business.currency_list) {
        await tx.wallet.create({
          data: {
            business_id: business.id,
            user_id: userId,
            type: 'COMMISSION',
            currency,
          },
        });
      }

      return business;
    });
  }

  async update(businessId: string, data: Partial<{
    name: string;
    description: string;
    logoUrl: string;
    coverUrl: string;
    address: string;
    latitude: number;
    longitude: number;
    phone: string;
    email: string;
    website: string;
    timezone: string;
    currencyList: Currency[];
    defaultTtlMinutes: number;
    guaranteeDays: number;
    catalogVisibility: 'PUBLIC' | 'APPROVAL_REQUIRED';
  }>) {
    return this.prisma.business.update({
      where: { id: businessId },
      data: {
        ...data,
        currency_list: data.currencyList,
        default_ttl_minutes: data.defaultTtlMinutes,
        guarantee_days: data.guaranteeDays,
        catalog_visibility: data.catalogVisibility,
      },
    });
  }

  // ============================================
  // MEMBERS MANAGEMENT
  // ============================================

  async getMembers(businessId: string) {
    return this.prisma.businessMember.findMany({
      where: { business_id: businessId },
      include: {
        user: {
          select: { id: true, email: true, phone: true, full_name: true, avatar_url: true, is_active: true },
        },
      },
      orderBy: { joined_at: 'desc' },
    });
  }

  async inviteMember(businessId: string, inviterId: string, data: { email: string; role: Role }) {
    // Verify inviter is OWNER
    const inviterMember = await this.prisma.businessMember.findUnique({
      where: { business_id_user_id: { business_id: businessId, user_id: inviterId } },
    });
    if (!inviterMember || inviterMember.role !== Role.OWNER) {
      throw new ForbiddenException('Only owners can invite members');
    }

    // Find or create user
    let user = await this.prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });
    if (!user) {
      user = await this.prisma.user.create({
        data: { email: data.email.toLowerCase(), full_name: data.email.split('@')[0] || 'user' },
      });
    }

    // Check if already member
    const existing = await this.prisma.businessMember.findUnique({
      where: { business_id_user_id: { business_id: businessId, user_id: user.id } },
    });

    if (existing) {
      if (existing.status === BusinessMemberStatus.ACTIVE) {
        throw new ConflictException('User is already an active member');
      }
      // Reactivate pending/blocked member
      return this.prisma.businessMember.update({
        where: { id: existing.id },
        data: { role: data.role, status: BusinessMemberStatus.PENDING_APPROVAL, invited_by: inviterId },
        include: { user: true },
      });
    }

    return this.prisma.businessMember.create({
      data: {
        business_id: businessId,
        user_id: user.id,
        role: data.role,
        status: BusinessMemberStatus.PENDING_APPROVAL,
        invited_by: inviterId,
      },
      include: { user: true },
    });
  }

  async updateMember(businessId: string, requesterId: string, targetUserId: string, data: {
    role?: Role;
    status?: BusinessMemberStatus;
  }) {
    // Verify requester is OWNER
    const requesterMember = await this.prisma.businessMember.findUnique({
      where: { business_id_user_id: { business_id: businessId, user_id: requesterId } },
    });
    if (!requesterMember || requesterMember.role !== Role.OWNER) {
      throw new ForbiddenException('Only owners can manage members');
    }

    // Cannot change own role/status
    if (targetUserId === requesterId) {
      throw new ForbiddenException('Cannot modify your own membership');
    }

    const targetMember = await this.prisma.businessMember.findUnique({
      where: { business_id_user_id: { business_id: businessId, user_id: targetUserId } },
    });

    if (!targetMember) {
      throw new NotFoundException('Member not found');
    }

    // If demoting from OWNER, ensure at least one other OWNER exists
    if (targetMember.role === Role.OWNER && data.role && data.role !== Role.OWNER) {
      const otherOwners = await this.prisma.businessMember.count({
        where: { business_id: businessId, role: Role.OWNER, user_id: { not: targetUserId } },
      });
      if (otherOwners === 0) {
        throw new ForbiddenException('Business must have at least one owner');
      }
    }

    return this.prisma.businessMember.update({
      where: { id: targetMember.id },
      data: {
        ...(data.role && { role: data.role }),
        ...(data.status && { status: data.status }),
      },
      include: { user: true },
    });
  }

  async removeMember(businessId: string, requesterId: string, targetUserId: string) {
    // Verify requester is OWNER
    const requesterMember = await this.prisma.businessMember.findUnique({
      where: { business_id_user_id: { business_id: businessId, user_id: requesterId } },
    });
    if (!requesterMember || requesterMember.role !== Role.OWNER) {
      throw new ForbiddenException('Only owners can remove members');
    }

    if (targetUserId === requesterId) {
      throw new ForbiddenException('Cannot remove yourself');
    }

    const targetMember = await this.prisma.businessMember.findUnique({
      where: { business_id_user_id: { business_id: businessId, user_id: targetUserId } },
    });

    if (!targetMember) {
      throw new NotFoundException('Member not found');
    }

    // If removing OWNER, ensure at least one other OWNER exists
    if (targetMember.role === Role.OWNER) {
      const otherOwners = await this.prisma.businessMember.count({
        where: { business_id: businessId, role: Role.OWNER, user_id: { not: targetUserId } },
      });
      if (otherOwners === 0) {
        throw new ForbiddenException('Business must have at least one owner');
      }
    }

    await this.prisma.businessMember.delete({ where: { id: targetMember.id } });
    return { message: 'Member removed successfully' };
  }

  private generateReferralCode(name: string): string {
    const prefix = name
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 6)
      .padEnd(6, 'X');
    const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}${suffix}`;
  }
}