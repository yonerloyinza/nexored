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
exports.BusinessService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let BusinessService = class BusinessService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findMyBusinesses(userId) {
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
    async findById(businessId) {
        const business = await this.prisma.business.findUnique({
            where: { id: businessId },
        });
        if (!business) {
            throw new common_1.NotFoundException('Business not found');
        }
        return business;
    }
    async findBySlug(slug) {
        const business = await this.prisma.business.findUnique({
            where: { slug },
        });
        if (!business) {
            throw new common_1.NotFoundException('Business not found');
        }
        return business;
    }
    async create(userId, data) {
        const existing = await this.prisma.business.findUnique({ where: { slug: data.slug } });
        if (existing) {
            throw new common_1.ConflictException('Slug already taken');
        }
        const referralCode = this.generateReferralCode(data.name);
        return this.prisma.$transaction(async (tx) => {
            const business = await tx.business.create({
                data: {
                    name: data.name,
                    slug: data.slug,
                    currency_list: data.currencyList || [client_1.Currency.CUP],
                    default_ttl_minutes: data.defaultTtlMinutes || 120,
                    guarantee_days: data.guaranteeDays || 7,
                },
            });
            await tx.businessMember.create({
                data: {
                    business_id: business.id,
                    user_id: userId,
                    role: client_1.Role.OWNER,
                    status: client_1.BusinessMemberStatus.ACTIVE,
                },
            });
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
    async update(businessId, data) {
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
    async getMembers(businessId) {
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
    async inviteMember(businessId, inviterId, data) {
        const inviterMember = await this.prisma.businessMember.findUnique({
            where: { business_id_user_id: { business_id: businessId, user_id: inviterId } },
        });
        if (!inviterMember || inviterMember.role !== client_1.Role.OWNER) {
            throw new common_1.ForbiddenException('Only owners can invite members');
        }
        let user = await this.prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });
        if (!user) {
            user = await this.prisma.user.create({
                data: { email: data.email.toLowerCase(), full_name: data.email.split('@')[0] || 'user' },
            });
        }
        const existing = await this.prisma.businessMember.findUnique({
            where: { business_id_user_id: { business_id: businessId, user_id: user.id } },
        });
        if (existing) {
            if (existing.status === client_1.BusinessMemberStatus.ACTIVE) {
                throw new common_1.ConflictException('User is already an active member');
            }
            return this.prisma.businessMember.update({
                where: { id: existing.id },
                data: { role: data.role, status: client_1.BusinessMemberStatus.PENDING_APPROVAL, invited_by: inviterId },
                include: { user: true },
            });
        }
        return this.prisma.businessMember.create({
            data: {
                business_id: businessId,
                user_id: user.id,
                role: data.role,
                status: client_1.BusinessMemberStatus.PENDING_APPROVAL,
                invited_by: inviterId,
            },
            include: { user: true },
        });
    }
    async updateMember(businessId, requesterId, targetUserId, data) {
        const requesterMember = await this.prisma.businessMember.findUnique({
            where: { business_id_user_id: { business_id: businessId, user_id: requesterId } },
        });
        if (!requesterMember || requesterMember.role !== client_1.Role.OWNER) {
            throw new common_1.ForbiddenException('Only owners can manage members');
        }
        if (targetUserId === requesterId) {
            throw new common_1.ForbiddenException('Cannot modify your own membership');
        }
        const targetMember = await this.prisma.businessMember.findUnique({
            where: { business_id_user_id: { business_id: businessId, user_id: targetUserId } },
        });
        if (!targetMember) {
            throw new common_1.NotFoundException('Member not found');
        }
        if (targetMember.role === client_1.Role.OWNER && data.role && data.role !== client_1.Role.OWNER) {
            const otherOwners = await this.prisma.businessMember.count({
                where: { business_id: businessId, role: client_1.Role.OWNER, user_id: { not: targetUserId } },
            });
            if (otherOwners === 0) {
                throw new common_1.ForbiddenException('Business must have at least one owner');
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
    async removeMember(businessId, requesterId, targetUserId) {
        const requesterMember = await this.prisma.businessMember.findUnique({
            where: { business_id_user_id: { business_id: businessId, user_id: requesterId } },
        });
        if (!requesterMember || requesterMember.role !== client_1.Role.OWNER) {
            throw new common_1.ForbiddenException('Only owners can remove members');
        }
        if (targetUserId === requesterId) {
            throw new common_1.ForbiddenException('Cannot remove yourself');
        }
        const targetMember = await this.prisma.businessMember.findUnique({
            where: { business_id_user_id: { business_id: businessId, user_id: targetUserId } },
        });
        if (!targetMember) {
            throw new common_1.NotFoundException('Member not found');
        }
        if (targetMember.role === client_1.Role.OWNER) {
            const otherOwners = await this.prisma.businessMember.count({
                where: { business_id: businessId, role: client_1.Role.OWNER, user_id: { not: targetUserId } },
            });
            if (otherOwners === 0) {
                throw new common_1.ForbiddenException('Business must have at least one owner');
            }
        }
        await this.prisma.businessMember.delete({ where: { id: targetMember.id } });
        return { message: 'Member removed successfully' };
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
};
exports.BusinessService = BusinessService;
exports.BusinessService = BusinessService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BusinessService);
//# sourceMappingURL=business.service.js.map