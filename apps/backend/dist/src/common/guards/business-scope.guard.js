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
var BusinessScopeGuard_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusinessScopeGuard = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const prisma_extension_1 = require("../../prisma/prisma.extension");
let BusinessScopeGuard = BusinessScopeGuard_1 = class BusinessScopeGuard {
    constructor(prismaExtension) {
        this.prismaExtension = prismaExtension;
        this.logger = new common_2.Logger(BusinessScopeGuard_1.name);
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        const businessId = request.params.businessId;
        if (!businessId) {
            throw new common_1.ForbiddenException('Business ID is required');
        }
        const membership = user.businessMemberships?.find((m) => m.businessId === businessId && m.status === 'ACTIVE');
        if (!membership) {
            this.logger.warn(`User ${user?.id} is not a member of business ${businessId}`);
            throw new common_1.ForbiddenException('Not a member of this business');
        }
        request.businessId = businessId;
        request.userRole = membership.role;
        request.businessMembership = membership;
        this.prismaExtension.setBusinessId(businessId);
        return true;
    }
};
exports.BusinessScopeGuard = BusinessScopeGuard;
exports.BusinessScopeGuard = BusinessScopeGuard = BusinessScopeGuard_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_extension_1.PrismaExtension])
], BusinessScopeGuard);
//# sourceMappingURL=business-scope.guard.js.map