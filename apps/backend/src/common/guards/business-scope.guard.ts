import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Logger } from '@nestjs/common';
import { PrismaExtension } from '../../prisma/prisma.extension';

@Injectable()
export class BusinessScopeGuard implements CanActivate {
  private readonly logger = new Logger(BusinessScopeGuard.name);

  constructor(private prismaExtension: PrismaExtension) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const businessId = request.params.businessId;

    if (!businessId) {
      throw new ForbiddenException('Business ID is required');
    }

    // Verify user is member of this business
    const membership = user.businessMemberships?.find(
      (m: any) => m.businessId === businessId && m.status === 'ACTIVE',
    );

    if (!membership) {
      this.logger.warn(`User ${user?.id} is not a member of business ${businessId}`);
      throw new ForbiddenException('Not a member of this business');
    }

    // Set RLS session variable for Prisma/PostgreSQL
    request.businessId = businessId;
    request.userRole = membership.role;
    request.businessMembership = membership;

    // Set Prisma middleware context
    this.prismaExtension.setBusinessId(businessId);

    return true;
  }
}