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
import { AgentLandingService } from './agent-landing.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser, IdempotencyKey } from '../common/decorators';
import { Role } from '@prisma/client';

@ApiTags('Agent Landing')
@Controller('agent-landings')
export class AgentLandingController {
  constructor(private service: AgentLandingService) {}

  // ============================================
  // PUBLIC ENDPOINTS (no auth)
  // ============================================

  @Get('public/:slug')
  @ApiOperation({ summary: 'Get public agent landing page' })
  @ApiParam({ name: 'slug', type: 'string' })
  async getPublicLanding(@Param('slug') slug: string) {
    return this.service.getLandingBySlug(slug);
  }

  @Post('public/:slug/appointments')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create appointment from landing page' })
  @ApiParam({ name: 'slug', type: 'string' })
  async createAppointment(
    @Param('slug') slug: string,
    @Body() dto: {
      customerName: string;
      customerPhone: string;
      customerEmail?: string;
      customerNotes?: string;
      itemId?: string;
      type: string;
      title: string;
      description?: string;
      scheduledAt: string;
      durationMinutes?: number;
      location?: string;
      details?: any;
    },
  ) {
    return this.service.createAppointment({
      landingSlug: slug,
      customerName: dto.customerName,
      customerPhone: dto.customerPhone,
      customerEmail: dto.customerEmail,
      customerNotes: dto.customerNotes,
      itemId: dto.itemId,
      type: dto.type,
      title: dto.title,
      description: dto.description,
      scheduledAt: new Date(dto.scheduledAt),
      durationMinutes: dto.durationMinutes,
      location: dto.location,
      details: dto.details,
    });
  }

  @Get('public/appointments/:appointmentId')
  @ApiOperation({ summary: 'Get public appointment details' })
  @ApiParam({ name: 'appointmentId', type: 'string' })
  async getPublicAppointment(@Param('appointmentId') appointmentId: string) {
    return this.service.getPublicAppointment(appointmentId);
  }

  // ============================================
  // AUTHENTICATED ENDPOINTS (Agent)
  // ============================================

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('AGENT', 'OWNER')
  @HttpCode(HttpStatus.CREATED)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create agent landing page' })
  async createLanding(
    @CurrentUser('id') userId: string,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: {
      slug: string;
      title: string;
      bio?: string;
      avatarUrl?: string;
      coverUrl?: string;
      phone?: string;
      whatsapp?: string;
      email?: string;
    },
  ) {
    return this.service.createLanding(userId, dto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get my landing pages' })
  async getMyLandings(@CurrentUser('id') userId: string) {
    return this.service.getMyLandings(userId);
  }

  @Patch(':landingId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update landing page' })
  @ApiParam({ name: 'landingId', type: 'string' })
  async updateLanding(
    @CurrentUser('id') userId: string,
    @Param('landingId') landingId: string,
    @Body() dto: any,
  ) {
    return this.service.updateLanding(landingId, userId, dto);
  }

  @Delete(':landingId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete landing page' })
  @ApiParam({ name: 'landingId', type: 'string' })
  async deleteLanding(
    @CurrentUser('id') userId: string,
    @Param('landingId') landingId: string,
  ) {
    return this.service.deleteLanding(landingId, userId);
  }

  // ============================================
  // PROMOTED ITEMS
  // ============================================

  @Post(':landingId/promote')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Promote an item on landing page' })
  @ApiParam({ name: 'landingId', type: 'string' })
  async promoteItem(
    @CurrentUser('id') userId: string,
    @Param('landingId') landingId: string,
    @Body() dto: {
      itemId: string;
      businessId: string;
      sortOrder?: number;
      isFeatured?: boolean;
      customTitle?: string;
      customCopy?: string;
    },
  ) {
    return this.service.promoteItem(landingId, userId, dto);
  }

  @Delete(':landingId/promote/:promotedItemId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove promoted item' })
  @ApiParam({ name: 'landingId', type: 'string' })
  @ApiParam({ name: 'promotedItemId', type: 'string' })
  async removePromotedItem(
    @CurrentUser('id') userId: string,
    @Param('landingId') landingId: string,
    @Param('promotedItemId') promotedItemId: string,
  ) {
    return this.service.removePromotedItem(landingId, userId, promotedItemId);
  }

  // ============================================
  // APPOINTMENTS (Agent)
  // ============================================

  @Get('appointments')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('AGENT', 'OWNER')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get my appointments' })
  @ApiQuery({ name: 'status', required: false, isArray: true })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async getAppointments(
    @CurrentUser('id') userId: string,
    @Query('status') status?: string | string[],
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
    return this.service.getAppointments(userId, { status: statusArray, take, cursor });
  }

  @Get('appointments/:appointmentId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('AGENT', 'OWNER')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get appointment details' })
  @ApiParam({ name: 'appointmentId', type: 'string' })
  async getAppointment(
    @CurrentUser('id') userId: string,
    @Param('appointmentId') appointmentId: string,
  ) {
    return this.service.getAppointmentById(appointmentId, userId);
  }

  @Post('appointments/:appointmentId/confirm')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('AGENT', 'OWNER')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Confirm appointment' })
  @ApiParam({ name: 'appointmentId', type: 'string' })
  async confirmAppointment(
    @CurrentUser('id') userId: string,
    @Param('appointmentId') appointmentId: string,
  ) {
    return this.service.confirmAppointment(appointmentId, userId);
  }

  @Post('appointments/:appointmentId/cancel')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('AGENT', 'OWNER')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel appointment' })
  @ApiParam({ name: 'appointmentId', type: 'string' })
  async cancelAppointment(
    @CurrentUser('id') userId: string,
    @Param('appointmentId') appointmentId: string,
    @Body() dto: { reason: string },
  ) {
    return this.service.cancelAppointment(appointmentId, userId, dto.reason);
  }

  @Post('appointments/:appointmentId/complete')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('AGENT', 'OWNER')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Complete appointment' })
  @ApiParam({ name: 'appointmentId', type: 'string' })
  async completeAppointment(
    @CurrentUser('id') userId: string,
    @Param('appointmentId') appointmentId: string,
  ) {
    return this.service.completeAppointment(appointmentId, userId);
  }
}