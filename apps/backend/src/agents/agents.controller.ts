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
import { AgentsService } from './agents.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';
import { CommissionType } from '@prisma/client';

@ApiTags('Agents')
@Controller('agents')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AgentsController {
  constructor(private agentsService: AgentsService) {}

  // ============================================
  // AGENT NETWORK LINKS
  // ============================================

  @Post('links')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create agent network link' })
  async createLink(
    @CurrentUser('id') driverId: string,
    @Body() dto: {
      parentUserId: string;
      agentId: string;
      hierarchyLevel: number;
      defaultCommType: CommissionType;
      defaultCommValue: number;
      defaultParcelCommValue?: number;
    },
  ) {
    return this.agentsService.createLink(driverId, dto);
  }

  @Get('links')
  @ApiOperation({ summary: 'Get agent network links (as driver)' })
  @ApiQuery({ name: 'agentId', required: false, type: String })
  @ApiQuery({ name: 'isActive', required: false, type: Boolean })
  async getLinks(
    @CurrentUser('id') driverId: string,
    @Query('agentId') agentId?: string,
    @Query('isActive') isActive?: boolean,
  ) {
    return this.agentsService.getLinks(driverId, { agentId, isActive });
  }

  @Get('links/me')
  @ApiOperation({ summary: 'Get my agent links (as agent)' })
  async getMyLinks(@CurrentUser('id') agentId: string) {
    return this.agentsService.getAgentLinks(agentId);
  }

  @Patch('links/:linkId')
  @ApiOperation({ summary: 'Update agent link' })
  @ApiParam({ name: 'linkId', type: 'string' })
  async updateLink(
    @CurrentUser('id') driverId: string,
    @Param('linkId') linkId: string,
    @Body() dto: Partial<{
      hierarchyLevel: number;
      defaultCommType: CommissionType;
      defaultCommValue: number;
      defaultParcelCommValue: number;
      isActive: boolean;
    }>,
  ) {
    return this.agentsService.updateLink(linkId, driverId, dto);
  }

  @Delete('links/:linkId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Deactivate agent link' })
  @ApiParam({ name: 'linkId', type: 'string' })
  async deactivateLink(
    @CurrentUser('id') driverId: string,
    @Param('linkId') linkId: string,
  ) {
    return this.agentsService.deactivateLink(linkId, driverId);
  }

  // ============================================
  // TRIP AGENT PERMISSIONS
  // ============================================

  @Post('trips/:tripId/agents')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Link agent to trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async linkAgentToTrip(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Body() dto: {
      agentId: string;
      parentUserId: string;
      hierarchyLevel: number;
      commType: CommissionType;
      commValue: number;
      parcelCommValue?: number;
    },
  ) {
    return this.agentsService.linkAgentToTrip(tripId, driverId, {
      ...dto,
      commType: dto.commType,
    });
  }

  @Get('trips/:tripId/agents')
  @ApiOperation({ summary: 'Get trip agents' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async getTripAgents(@Param('tripId') tripId: string) {
    return this.agentsService.getTripAgents(tripId);
  }

  @Patch('trips/:tripId/agents/:permissionId')
  @ApiOperation({ summary: 'Update trip agent permission' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'permissionId', type: 'string' })
  async updateTripAgent(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Param('permissionId') permissionId: string,
    @Body() dto: Partial<{
      hierarchyLevel: number;
      commType: CommissionType;
      commValue: number;
      parcelCommValue: number;
    }>,
  ) {
    return this.agentsService.updateTripAgentPermission(permissionId, driverId, dto);
  }

  @Delete('trips/:tripId/agents/:permissionId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove agent from trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'permissionId', type: 'string' })
  async removeTripAgent(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Param('permissionId') permissionId: string,
  ) {
    return this.agentsService.removeTripAgent(permissionId, driverId);
  }

  // ============================================
  // AGENT'S TRIPS (Torre de Control)
  // ============================================

  @Get('me/trips')
  @ApiOperation({ summary: 'Get agent trips (Torre de Control)' })
  @ApiQuery({ name: 'status', required: false, isArray: true })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async getMyTrips(
    @CurrentUser('id') agentId: string,
    @Query('status') status?: string | string[],
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
    return this.agentsService.getAgentTrips(agentId, {
      status: statusArray,
      take,
      cursor,
    });
  }

  // ============================================
  // SUBORDINATES
  // ============================================

  @Get('trips/:tripId/subordinates/:userId')
  @ApiOperation({ summary: 'Get subordinate agents' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiParam({ name: 'userId', type: 'string' })
  async getSubordinates(
    @Param('tripId') tripId: string,
    @Param('userId') userId: string,
  ) {
    return this.agentsService.getSubordinateTree(tripId, userId);
  }
}