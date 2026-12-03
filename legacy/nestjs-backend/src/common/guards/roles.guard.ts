import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const userRole = request.userRole;

    // For non-business-scoped endpoints (e.g., agent landings), check user memberships
    if (!userRole && request.user?.businessMemberships?.length > 0) {
      const userRoles = request.user.businessMemberships.map((m: any) => m.role);
      const hasAnyRole = requiredRoles.some((r: Role) => userRoles.includes(r));
      if (hasAnyRole) {
        return true;
      }
    }

    if (!userRole) {
      throw new ForbiddenException('Role not determined');
    }

    const hasRole = requiredRoles.includes(userRole);
    if (!hasRole) {
      throw new ForbiddenException(`Required roles: ${requiredRoles.join(', ')}`);
    }

    return true;
  }
}