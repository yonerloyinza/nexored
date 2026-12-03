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
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ItemsService } from './items.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser, CurrentBusinessId, CurrentUserRole, IdempotencyKey } from '../common/decorators';
import { ItemType, ItemVisibility, Currency, Role } from '@prisma/client';

@ApiTags('Items')
@Controller('businesses/:businessId/items')
@UseGuards(JwtAuthGuard, BusinessScopeGuard)
@ApiBearerAuth()
export class ItemsController {
  constructor(private itemsService: ItemsService) {}

  @Get()
  @ApiOperation({ summary: 'List items with filters' })
  @ApiQuery({ name: 'type', required: false, enum: ItemType })
  @ApiQuery({ name: 'isActive', required: false, type: Boolean })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async list(
    @CurrentBusinessId() businessId: string,
    @Query('type') type?: ItemType,
    @Query('isActive') isActive?: boolean,
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    return this.itemsService.findMany(businessId, { type, isActive, take, cursor });
  }

  @Get(':itemId')
  @ApiOperation({ summary: 'Get item by ID' })
  @ApiParam({ name: 'itemId', type: 'string' })
  async getById(@CurrentBusinessId() businessId: string, @Param('itemId') itemId: string) {
    return this.itemsService.findById(businessId, itemId);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles('OWNER')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new item' })
  async create(
    @CurrentBusinessId() businessId: string,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: {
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
    },
  ) {
    return this.itemsService.create(businessId, dto);
  }

  @Patch(':itemId')
  @UseGuards(RolesGuard)
  @Roles('OWNER')
  @ApiOperation({ summary: 'Update item' })
  @ApiParam({ name: 'itemId', type: 'string' })
  async update(
    @CurrentBusinessId() businessId: string,
    @Param('itemId') itemId: string,
    @Body() dto: Partial<{
      name: string;
      description: string;
      basePrice: number;
      stockQuantity: number;
      ttlMinutes: number;
      visibility: ItemVisibility;
      details: any;
      marketingImages: string[];
      marketingPdfUrl: string;
      marketingCopy: string;
    }>,
  ) {
    return this.itemsService.update(businessId, itemId, dto);
  }

  @Delete(':itemId')
  @UseGuards(RolesGuard)
  @Roles('OWNER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete item (soft delete)' })
  @ApiParam({ name: 'itemId', type: 'string' })
  async delete(@CurrentBusinessId() businessId: string, @Param('itemId') itemId: string) {
    return this.itemsService.delete(businessId, itemId);
  }

  @Post(':itemId/stock')
  @UseGuards(RolesGuard)
  @Roles('OWNER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Adjust item stock (reservation/release)' })
  @ApiParam({ name: 'itemId', type: 'string' })
  async adjustStock(
    @CurrentBusinessId() businessId: string,
    @Param('itemId') itemId: string,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: { change: number; reason: string; referenceId?: string },
  ) {
    return this.itemsService.adjustStock(businessId, itemId, dto.change, dto.reason, dto.referenceId);
  }

  // ============================================
  // REFERRAL (Agent only)
  // ============================================

  @Get(':itemId/referral')
  @UseGuards(RolesGuard)
  @Roles('AGENT')
  @ApiOperation({ summary: 'Generate referral link for agent' })
  @ApiParam({ name: 'itemId', type: 'string' })
  async getReferralLink(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') agentId: string,
    @Param('itemId') itemId: string,
  ) {
    return this.itemsService.getReferralLink(businessId, itemId, agentId);
  }
}