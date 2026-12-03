import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { CopilotService } from './copilot.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';

@ApiTags('Copilot')
@Controller('copilot')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CopilotController {
  constructor(private copilotService: CopilotService) {}

  @Post('trips/:tripId/link')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Link assistant to trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async linkAssistant(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
    @Body() dto: { assistantId: string },
  ) {
    return this.copilotService.linkAssistant(tripId, driverId, dto.assistantId);
  }

  @Post('trips/:tripId/unlink')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Unlink assistant from trip' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async unlinkAssistant(
    @CurrentUser('id') driverId: string,
    @Param('tripId') tripId: string,
  ) {
    return this.copilotService.unlinkAssistant(tripId, driverId);
  }

  @Get('trips/:tripId/permissions')
  @ApiOperation({ summary: 'Get assistant permissions' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async getPermissions(
    @Param('tripId') tripId: string,
    @CurrentUser('id') assistantId: string,
  ) {
    return this.copilotService.getAssistantPermissions(tripId, assistantId);
  }

  @Post('trips/:tripId/keyboard-lock')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Check keyboard lock based on speed' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async checkKeyboardLock(
    @Param('tripId') tripId: string,
    @Body() dto: { speed: number },
  ) {
    return this.copilotService.checkKeyboardLock(tripId, dto.speed);
  }
}