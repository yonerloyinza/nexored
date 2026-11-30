import { BusinessService } from './business.service';
import { Role, BusinessMemberStatus, Currency } from '@prisma/client';
export declare class BusinessController {
    private businessService;
    constructor(businessService: BusinessService);
    getMyBusinesses(userId: string): Promise<{
        myRole: import("@prisma/client").$Enums.Role;
        myStatus: import("@prisma/client").$Enums.BusinessMemberStatus;
        id: string;
        email: string | null;
        phone: string | null;
        is_active: boolean;
        created_at: Date;
        updated_at: Date;
        name: string;
        slug: string;
        description: string | null;
        logo_url: string | null;
        cover_url: string | null;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        website: string | null;
        timezone: string;
        currency_list: import("@prisma/client").$Enums.Currency[];
        default_ttl_minutes: number;
        guarantee_days: number;
        catalog_visibility: import("@prisma/client").$Enums.ItemVisibility;
    }[]>;
    create(userId: string, idempotencyKey: string, dto: {
        name: string;
        slug: string;
        currencyList?: Currency[];
        defaultTtlMinutes?: number;
        guaranteeDays?: number;
    }): Promise<{
        id: string;
        email: string | null;
        phone: string | null;
        is_active: boolean;
        created_at: Date;
        updated_at: Date;
        name: string;
        slug: string;
        description: string | null;
        logo_url: string | null;
        cover_url: string | null;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        website: string | null;
        timezone: string;
        currency_list: import("@prisma/client").$Enums.Currency[];
        default_ttl_minutes: number;
        guarantee_days: number;
        catalog_visibility: import("@prisma/client").$Enums.ItemVisibility;
    }>;
    getById(businessId: string): Promise<{
        id: string;
        email: string | null;
        phone: string | null;
        is_active: boolean;
        created_at: Date;
        updated_at: Date;
        name: string;
        slug: string;
        description: string | null;
        logo_url: string | null;
        cover_url: string | null;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        website: string | null;
        timezone: string;
        currency_list: import("@prisma/client").$Enums.Currency[];
        default_ttl_minutes: number;
        guarantee_days: number;
        catalog_visibility: import("@prisma/client").$Enums.ItemVisibility;
    }>;
    update(businessId: string, dto: Partial<{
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
    }>): Promise<{
        id: string;
        email: string | null;
        phone: string | null;
        is_active: boolean;
        created_at: Date;
        updated_at: Date;
        name: string;
        slug: string;
        description: string | null;
        logo_url: string | null;
        cover_url: string | null;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        website: string | null;
        timezone: string;
        currency_list: import("@prisma/client").$Enums.Currency[];
        default_ttl_minutes: number;
        guarantee_days: number;
        catalog_visibility: import("@prisma/client").$Enums.ItemVisibility;
    }>;
    getMembers(businessId: string): Promise<({
        user: {
            id: string;
            email: string | null;
            phone: string | null;
            full_name: string;
            avatar_url: string | null;
            is_active: boolean;
        };
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        user_id: string;
        role: import("@prisma/client").$Enums.Role;
        status: import("@prisma/client").$Enums.BusinessMemberStatus;
        invited_by: string | null;
        joined_at: Date;
    })[]>;
    inviteMember(businessId: string, userId: string, idempotencyKey: string, dto: {
        email: string;
        role: Role;
    }): Promise<{
        user: {
            id: string;
            email: string | null;
            phone: string | null;
            password_hash: string | null;
            full_name: string;
            avatar_url: string | null;
            is_active: boolean;
            avg_rating: number;
            total_reviews: number;
            created_at: Date;
            updated_at: Date;
        };
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        user_id: string;
        role: import("@prisma/client").$Enums.Role;
        status: import("@prisma/client").$Enums.BusinessMemberStatus;
        invited_by: string | null;
        joined_at: Date;
    }>;
    updateMember(businessId: string, userId: string, targetUserId: string, dto: {
        role?: Role;
        status?: BusinessMemberStatus;
    }): Promise<{
        user: {
            id: string;
            email: string | null;
            phone: string | null;
            password_hash: string | null;
            full_name: string;
            avatar_url: string | null;
            is_active: boolean;
            avg_rating: number;
            total_reviews: number;
            created_at: Date;
            updated_at: Date;
        };
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        business_id: string;
        user_id: string;
        role: import("@prisma/client").$Enums.Role;
        status: import("@prisma/client").$Enums.BusinessMemberStatus;
        invited_by: string | null;
        joined_at: Date;
    }>;
    removeMember(businessId: string, userId: string, targetUserId: string): Promise<{
        message: string;
    }>;
}
