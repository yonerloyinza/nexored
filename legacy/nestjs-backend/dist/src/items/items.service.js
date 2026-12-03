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
exports.ItemsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const uuid_1 = require("uuid");
const jwt = require("jsonwebtoken");
let ItemsService = class ItemsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findMany(businessId, filters) {
        const where = { business_id: businessId };
        if (filters.type)
            where.type = filters.type;
        if (filters.isActive !== undefined)
            where.is_active = filters.isActive;
        const items = await this.prisma.item.findMany({
            where,
            orderBy: [{ sort_order: 'asc' }, { created_at: 'desc' }],
            take: (filters.take || 20) + 1,
            cursor: filters.cursor ? { id: filters.cursor } : undefined,
        });
        let nextCursor;
        if (items.length > (filters.take || 20)) {
            const nextItem = items.pop();
            nextCursor = nextItem.id;
        }
        return { items, nextCursor };
    }
    async findById(businessId, itemId) {
        const item = await this.prisma.item.findFirst({
            where: { id: itemId, business_id: businessId },
        });
        if (!item)
            throw new common_1.NotFoundException('Item not found');
        return item;
    }
    async findByReferralCode(referralCode) {
        const item = await this.prisma.item.findUnique({ where: { referral_code: referralCode } });
        if (!item)
            throw new common_1.NotFoundException('Invalid referral code');
        return item;
    }
    async create(businessId, dto) {
        this.validateDetails(dto.type, dto.details);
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
                visibility: dto.visibility || client_1.ItemVisibility.PUBLIC,
                details: dto.details,
                marketing_images: dto.marketingImages || [],
                marketing_pdf_url: dto.marketingPdfUrl,
                marketing_copy: dto.marketingCopy,
                referral_code: referralCode,
            },
        });
    }
    async update(businessId, itemId, dto) {
        const item = await this.findById(businessId, itemId);
        if (dto.type && dto.type !== item.type) {
            throw new common_1.BadRequestException('Cannot change item type');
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
    async delete(businessId, itemId) {
        await this.findById(businessId, itemId);
        return this.prisma.item.update({
            where: { id: itemId },
            data: { is_active: false },
        });
    }
    async adjustStock(businessId, itemId, change, reason, referenceId) {
        const item = await this.findById(businessId, itemId);
        if (item.type !== 'PHYSICAL_PRODUCT') {
            throw new common_1.BadRequestException('Stock adjustments only for physical products');
        }
        const newReserved = item.reserved_quantity + change;
        if (newReserved < 0 || newReserved > item.stock_quantity) {
            throw new common_1.ConflictException('Invalid stock adjustment');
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
    async getReferralLink(businessId, itemId, agentId) {
        const item = await this.findById(businessId, itemId);
        const member = await this.prisma.businessMember.findUnique({
            where: { business_id_user_id: { business_id: businessId, user_id: agentId } },
        });
        if (!member || member.role !== client_1.Role.AGENT) {
            throw new common_1.ForbiddenException('Only agents can generate referral links');
        }
        const token = (0, uuid_1.v4)();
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
    validateDetails(type, details) {
        switch (type) {
            case 'PHYSICAL_PRODUCT':
                if (!details.variants || !Array.isArray(details.variants)) {
                    throw new common_1.BadRequestException('PHYSICAL_PRODUCT requires variants array');
                }
                for (const variant of details.variants) {
                    if (!variant.sku || !variant.name || typeof variant.priceAdjustment !== 'number' || typeof variant.stock !== 'number') {
                        throw new common_1.BadRequestException('Invalid variant format: {sku, name, priceAdjustment, stock}');
                    }
                }
                break;
            case 'TICKET_PASSAGE':
                if (!details.required_fields || !Array.isArray(details.required_fields)) {
                    throw new common_1.BadRequestException('TICKET_PASSAGE requires required_fields array');
                }
                for (const field of details.required_fields) {
                    if (!field.name || !field.type || typeof field.required !== 'boolean') {
                        throw new common_1.BadRequestException('Invalid field format: {name, type, required, label?}');
                    }
                }
                break;
            case 'RESTAURANT_PROMO':
                if (!details.benefit_description || typeof details.daily_cap !== 'number' ||
                    !details.commission_type || !details.commission_value) {
                    throw new common_1.BadRequestException('RESTAURANT_PROMO requires benefit_description, daily_cap, commission_type, commission_value');
                }
                break;
        }
    }
    generateReferralCode(name) {
        const prefix = name
            .toUpperCase()
            .replace(/[^A-Z0-9]/g, '')
            .slice(0, 6)
            .padEnd(6, 'X');
        const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
        return `${prefix}${suffix}`;
    }
    generateMagicLinkToken(token, businessId, agentId) {
        const secret = process.env.MAGIC_LINK_SECRET;
        return jwt.sign({ token, businessId, agentId, purpose: 'referral', jti: (0, uuid_1.v4)() }, secret, { expiresIn: '24h' });
    }
};
exports.ItemsService = ItemsService;
exports.ItemsService = ItemsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ItemsService);
//# sourceMappingURL=items.service.js.map