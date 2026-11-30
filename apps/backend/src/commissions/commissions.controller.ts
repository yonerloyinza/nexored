import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { CommissionsService } from './commissions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';

@ApiTags('Commissions')
@Controller('commissions')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CommissionsController {
  constructor(private commissionsService: CommissionsService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get my commission summary' })
  async getMySummary(@CurrentUser('id') agentId: string) {
    return this.commissionsService.getCommissionSummary(agentId);
  }

  @Get('me/list')
  @ApiOperation({ summary: 'Get my commissions' })
  @ApiQuery({ name: 'tripId', required: false, type: String })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiQuery({ name: 'take', required: false, type: Number })
  async getMyCommissions(
    @CurrentUser('id') agentId: string,
    @Query('tripId') tripId?: string,
    @Query('status') status?: string,
    @Query('take') take?: number,
  ) {
    return this.commissionsService.getAgentCommissions(agentId, { tripId, status, take });
  }

  @Get('trips/:tripId')
  @ApiOperation({ summary: 'Get trip commissions' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async getTripCommissions(@Param('tripId') tripId: string) {
    return this.commissionsService.getTripCommissions(tripId);
  }

  @Post('trips/:tripId/settle')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Settle commissions for trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async settleTrip(@Param('tripId') tripId: string) {
    return this.commissionsService.settleCommissions(tripId);
  }
}