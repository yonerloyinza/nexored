import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { BusinessService } from './business.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser, CurrentBusinessId, IdempotencyKey } from '../common/decorators';
import { Role, BusinessMemberStatus, Currency } from '@prisma/client';

@ApiTags('Business')
@Controller('businesses')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BusinessController {
  constructor(private businessService: BusinessService) {}

  @Get()
  @ApiOperation({ summary: 'Get my businesses' })
  async getMyBusinesses(@CurrentUser('id') userId: string) {
    return this.businessService.findMyBusinesses(userId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new business' })
  async create(
    @CurrentUser('id') userId: string,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: {
      name: string;
      slug: string;
      currencyList?: Currency[];
      defaultTtlMinutes?: number;
      guaranteeDays?: number;
    },
  ) {
    return this.businessService.create(userId, dto);
  }

  @Get(':businessId')
  @UseGuards(BusinessScopeGuard)
  @ApiOperation({ summary: 'Get business by ID' })
  @ApiParam({ name: 'businessId', type: 'string' })
  async getById(@CurrentBusinessId() businessId: string) {
    return this.businessService.findById(businessId);
  }

  @Patch(':businessId')
  @UseGuards(BusinessScopeGuard, RolesGuard)
  @Roles('OWNER')
  @ApiOperation({ summary: 'Update business settings' })
  @ApiParam({ name: 'businessId', type: 'string' })
  async update(
    @CurrentBusinessId() businessId: string,
    @Body() dto: Partial<{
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
    }>,
  ) {
    return this.businessService.update(businessId, dto);
  }

  // ============================================
  // MEMBERS
  // ============================================

  @Get(':businessId/members')
  @UseGuards(BusinessScopeGuard, RolesGuard)
  @Roles('OWNER')
  @ApiOperation({ summary: 'List business members' })
  @ApiParam({ name: 'businessId', type: 'string' })
  async getMembers(@CurrentBusinessId() businessId: string) {
    return this.businessService.getMembers(businessId);
  }

  @Post(':businessId/members')
  @UseGuards(BusinessScopeGuard, RolesGuard)
  @Roles('OWNER')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Invite a new member' })
  @ApiParam({ name: 'businessId', type: 'string' })
  async inviteMember(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: { email: string; role: Role },
  ) {
    return this.businessService.inviteMember(businessId, userId, dto);
  }

  @Patch(':businessId/members/:userId')
  @UseGuards(BusinessScopeGuard, RolesGuard)
  @Roles('OWNER')
  @ApiOperation({ summary: 'Update member role or status' })
  @ApiParam({ name: 'businessId', type: 'string' })
  @ApiParam({ name: 'userId', type: 'string' })
  async updateMember(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @Param('userId') targetUserId: string,
    @Body() dto: { role?: Role; status?: BusinessMemberStatus },
  ) {
    return this.businessService.updateMember(businessId, userId, targetUserId, dto);
  }

  @Delete(':businessId/members/:userId')
  @UseGuards(BusinessScopeGuard, RolesGuard)
  @Roles('OWNER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove a member' })
  @ApiParam({ name: 'businessId', type: 'string' })
  @ApiParam({ name: 'userId', type: 'string' })
  async removeMember(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @Param('userId') targetUserId: string,
  ) {
    return this.businessService.removeMember(businessId, userId, targetUserId);
  }
}