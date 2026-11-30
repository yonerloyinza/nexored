import { Injectable, NotFoundException, ForbiddenException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, ItemType, ItemVisibility, Role, Currency } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import * as jwt from 'jsonwebtoken';

interface CreateItemDto {
  type: ItemType;
  name: string;
  description?: string;
  basePrice: number;
  currency: Currency;
  stockQuantity?: number;
  ttlMinutes?: number;
  visibility?: ItemVisibility;
  details: any;
  marketingImages?: string[];
  marketingPdfUrl?: string;
  marketingCopy?: string;
}

@Injectable()
export class ItemsService {
  constructor(private prisma: PrismaService) {}

  async findMany(businessId: string, filters: {
    type?: ItemType;
    isActive?: boolean;
    take?: number;
    cursor?: string;
  }) {
    const where: Prisma.ItemWhereInput = { business_id: businessId };
    if (filters.type) where.type = filters.type;
    if (filters.isActive !== undefined) where.is_active = filters.isActive;

    const items = await this.prisma.item.findMany({
      where,
      orderBy: [{ sort_order: 'asc' }, { created_at: 'desc' }],
      take: (filters.take || 20) + 1,
      cursor: filters.cursor ? { id: filters.cursor } : undefined,
    });

    let nextCursor: string | undefined;
    if (items.length > (filters.take || 20)) {
      const nextItem = items.pop();
      nextCursor = nextItem!.id;
    }

    return { items, nextCursor };
  }

  async findById(businessId: string, itemId: string) {
    const item = await this.prisma.item.findFirst({
      where: { id: itemId, business_id: businessId },
    });

    if (!item) throw new NotFoundException('Item not found');
    return item;
  }

  async findByReferralCode(referralCode: string) {
    const item = await this.prisma.item.findUnique({ where: { referral_code: referralCode } });
    if (!item) throw new NotFoundException('Invalid referral code');
    return item;
  }

  async create(businessId: string, dto: CreateItemDto) {
    // Validate details based on type
    this.validateDetails(dto.type, dto.details);

    // Generate referral code
    const referralCode = this.generateReferralCode(dto.name);

    return this.prisma.item.create({
      data: {
        business_id: businessId,
        type: dto.type,
        name: dto.name,
        description: dto.description,
        base_price: dto.basePrice,
        currency: dto.currency,
        stock_quantity: dto.stockQuantity || 0,
        ttl_minutes: dto.ttlMinutes,
        visibility: dto.visibility || ItemVisibility.PUBLIC,
        details: dto.details,
        marketing_images: dto.marketingImages || [],
        marketing_pdf_url: dto.marketingPdfUrl,
        marketing_copy: dto.marketingCopy,
        referral_code: referralCode,
      },
    });
  }

  async update(businessId: string, itemId: string, dto: Partial<CreateItemDto>) {
    const item = await this.findById(businessId, itemId);

    if (dto.type && dto.type !== item.type) {
      throw new BadRequestException('Cannot change item type');
    }

    if (dto.details) {
      this.validateDetails(dto.type || item.type, dto.details);
    }

    return this.prisma.item.update({
      where: { id: itemId },
      data: {
        ...dto,
        base_price: dto.basePrice,
        stock_quantity: dto.stockQuantity,
        ttl_minutes: dto.ttlMinutes,
        marketing_images: dto.marketingImages,
        marketing_pdf_url: dto.marketingPdfUrl,
        marketing_copy: dto.marketingCopy,
      },
    });
  }

  async delete(businessId: string, itemId: string) {
    await this.findById(businessId, itemId);
    // Soft delete
    return this.prisma.item.update({
      where: { id: itemId },
      data: { is_active: false },
    });
  }

  async adjustStock(businessId: string, itemId: string, change: number, reason: string, referenceId?: string) {
    const item = await this.findById(businessId, itemId);

    if (item.type !== 'PHYSICAL_PRODUCT') {
      throw new BadRequestException('Stock adjustments only for physical products');
    }

    const newReserved = item.reserved_quantity + change;
    if (newReserved < 0 || newReserved > item.stock_quantity) {
      throw new ConflictException('Invalid stock adjustment');
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.item.update({
        where: { id: itemId },
        data: { reserved_quantity: { increment: change } },
      });

      await tx.stockEvent.create({
        data: {
          item_id: itemId,
          business_id: businessId,
          change,
          reason,
          reference_id: referenceId,
          previous_qty: item.reserved_quantity,
          new_qty: newReserved,
        },
      });

      return updated;
    });
  }

  async getReferralLink(businessId: string, itemId: string, agentId: string) {
    const item = await this.findById(businessId, itemId);

    // Verify agent is member of business
    const member = await this.prisma.businessMember.findUnique({
      where: { business_id_user_id: { business_id: businessId, user_id: agentId } },
    });
    if (!member || member.role !== Role.AGENT) {
      throw new ForbiddenException('Only agents can generate referral links');
    }

    // Generate magic link token for this agent + item
    const token = uuidv4();
    const magicLinkToken = this.generateMagicLinkToken(token, businessId, agentId);

    return {
      referralUrl: `${process.env.PWA_URL}/t/${magicLinkToken}?ref=${item.referral_code}`,
      qrCodeImage: `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(`${process.env.PWA_URL}/t/${magicLinkToken}?ref=${item.referral_code}`)}`,
      marketingKit: {
        images: item.marketing_images,
        pdfMenu: item.marketing_pdf_url,
        copy: item.marketing_copy,
      },
    };
  }

  private validateDetails(type: ItemType, details: any) {
    switch (type) {
      case 'PHYSICAL_PRODUCT':
        if (!details.variants || !Array.isArray(details.variants)) {
          throw new BadRequestException('PHYSICAL_PRODUCT requires variants array');
        }
        for (const variant of details.variants) {
          if (!variant.sku || !variant.name || typeof variant.priceAdjustment !== 'number' || typeof variant.stock !== 'number') {
            throw new BadRequestException('Invalid variant format: {sku, name, priceAdjustment, stock}');
          }
        }
        break;
      case 'TICKET_PASSAGE':
        if (!details.required_fields || !Array.isArray(details.required_fields)) {
          throw new BadRequestException('TICKET_PASSAGE requires required_fields array');
        }
        for (const field of details.required_fields) {
          if (!field.name || !field.type || typeof field.required !== 'boolean') {
            throw new BadRequestException('Invalid field format: {name, type, required, label?}');
          }
        }
        break;
      case 'RESTAURANT_PROMO':
        if (!details.benefit_description || typeof details.daily_cap !== 'number' ||
            !details.commission_type || !details.commission_value) {
          throw new BadRequestException('RESTAURANT_PROMO requires benefit_description, daily_cap, commission_type, commission_value');
        }
        break;
    }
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

  private generateMagicLinkToken(token: string, businessId: string, agentId: string): string {
    const secret = process.env.MAGIC_LINK_SECRET!;
    return jwt.sign(
      { token, businessId, agentId, purpose: 'referral', jti: uuidv4() },
      secret,
      { expiresIn: '24h' },
    );
  }
}