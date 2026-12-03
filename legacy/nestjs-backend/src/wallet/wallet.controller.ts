import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { WalletService } from './wallet.service';
import { SettlementService } from './settlement.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser, CurrentBusinessId, CurrentUserRole, IdempotencyKey } from '../common/decorators';
import { WalletType, Currency, SettlementStatus, SettlementMethod, Role } from '@prisma/client';

@ApiTags('Wallet')
@Controller('businesses/:businessId/wallets')
@UseGuards(JwtAuthGuard, BusinessScopeGuard)
@ApiBearerAuth()
export class WalletController {
  constructor(
    private walletService: WalletService,
    private settlementService: SettlementService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get my wallets for this business' })
  async getMyWallets(@CurrentBusinessId() businessId: string, @CurrentUser('id') userId: string) {
    return this.walletService.getWallets(businessId, userId);
  }

  @Get(':walletId')
  @ApiOperation({ summary: 'Get wallet details with balance' })
  @ApiParam({ name: 'walletId', type: 'string' })
  async getWallet(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @Param('walletId') walletId: string,
  ) {
    return this.walletService.getWallets(businessId, userId).then((wallets) => wallets.find((w) => w.id === walletId) || null);
  }

  @Get(':walletId/transactions')
  @ApiOperation({ summary: 'Get wallet transaction history' })
  @ApiParam({ name: 'walletId', type: 'string' })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async getTransactions(
    @CurrentBusinessId() businessId: string,
    @Param('walletId') walletId: string,
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    return this.walletService.getTransactions(businessId, walletId, take, cursor);
  }

  // ============================================
  // SETTLEMENTS
  // ============================================

  @Post('settlements')
  @UseGuards(RolesGuard)
  @Roles('AGENT', 'COURIER')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Request settlement (withdrawal)' })
  async requestSettlement(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: { walletId: string; amount: number; method: SettlementMethod; evidenceUrl?: string },
  ) {
    return this.settlementService.requestSettlement(userId, businessId, dto);
  }

  @Get('settlements')
  @ApiOperation({ summary: 'List settlements' })
  @ApiQuery({ name: 'status', required: false, isArray: true, enum: SettlementStatus })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async listSettlements(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @Query('status') status?: SettlementStatus | SettlementStatus[],
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
    return this.settlementService.getSettlements(businessId, userId, role, {
      status: statusArray,
      take,
      cursor,
    });
  }

  @Get('settlements/:settlementId')
  @ApiOperation({ summary: 'Get settlement details' })
  @ApiParam({ name: 'settlementId', type: 'string' })
  async getSettlement(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @Param('settlementId') settlementId: string,
  ) {
    return this.settlementService.getSettlementById(businessId, settlementId, userId, role);
  }

  // ============================================
  // DUAL CONFIRMATION - OWNER ACTIONS
  // ============================================

  @Post('settlements/:settlementId/mark-paid')
  @UseGuards(RolesGuard)
  @Roles('OWNER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Owner marks settlement as paid (Step 1 of dual confirmation)' })
  @ApiParam({ name: 'settlementId', type: 'string' })
  async markAsPaid(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') ownerId: string,
    @Param('settlementId') settlementId: string,
    @Body() dto: { evidenceUrl?: string },
  ) {
    return this.settlementService.markAsPaid(ownerId, businessId, settlementId, dto.evidenceUrl);
  }

  // ============================================
  // DUAL CONFIRMATION - REQUESTER ACTIONS
  // ============================================

  @Post('settlements/:settlementId/confirm')
  @UseGuards(RolesGuard)
  @Roles('AGENT', 'COURIER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Requester confirms receipt (Step 2 of dual confirmation)' })
  @ApiParam({ name: 'settlementId', type: 'string' })
  async confirmReceipt(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @Param('settlementId') settlementId: string,
  ) {
    return this.settlementService.confirmReceipt(userId, businessId, settlementId);
  }

  @Post('settlements/:settlementId/dispute')
  @UseGuards(RolesGuard)
  @Roles('AGENT', 'COURIER', 'OWNER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Dispute a settlement' })
  @ApiParam({ name: 'settlementId', type: 'string' })
  async dispute(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @Param('settlementId') settlementId: string,
    @Body() dto: { reason: string },
  ) {
    // Owner can also dispute
    if (role === 'OWNER') {
      // For owner disputes, we need a different flow
      // This is simplified - in practice owner would use mark-paid with different evidence
    }
    return this.settlementService.dispute(userId, businessId, settlementId, dto.reason);
  }

  @Post('settlements/:settlementId/cancel')
  @UseGuards(RolesGuard)
  @Roles('AGENT', 'COURIER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel a requested settlement' })
  @ApiParam({ name: 'settlementId', type: 'string' })
  async cancel(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @Param('settlementId') settlementId: string,
  ) {
    return this.settlementService.cancel(userId, businessId, settlementId);
  }
}