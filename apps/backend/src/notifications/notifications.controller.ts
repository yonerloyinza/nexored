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
import { NotificationsService } from './notifications.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';

@ApiTags('Notifications')
@Controller('notifications')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class NotificationsController {
  constructor(private notificationsService: NotificationsService) {}

  @Post('send')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send notification to user' })
  async sendToUser(
    @CurrentUser('id') userId: string,
    @Body() dto: {
      title: string;
      body: string;
      type: 'order' | 'trip' | 'settlement' | 'chat' | 'broadcast' | 'alert';
      deepLink?: string;
      data?: Record<string, string>;
    },
  ) {
    return this.notificationsService.sendToUser(userId, dto);
  }

  @Post('trips/:tripId/alert')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send notification to all trip participants' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async sendToTrip(
    @Param('tripId') tripId: string,
    @Body() dto: {
      title: string;
      body: string;
      type: 'trip_alert' | 'terminal_alert' | 'breakdown' | 'transfer';
      data?: Record<string, string>;
    },
  ) {
    return this.notificationsService.sendToTrip(tripId, dto);
  }

  @Post('trips/:tripId/terminal-alert')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send terminal alert (push + SMS fallback)' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async sendTerminalAlert(
    @Param('tripId') tripId: string,
    @Body() dto: { content: string; countdownSeconds: number },
  ) {
    const pushResult = await this.notificationsService.sendTerminalAlert(tripId, {
      content: dto.content,
      countdownSeconds: dto.countdownSeconds,
    });
    const smsResult = await this.notificationsService.sendTerminalAlertSms(tripId, dto.content);
    return { push: pushResult, sms: smsResult };
  }

  @Post('trips/:tripId/breakdown')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send breakdown alert' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async sendBreakdown(
    @Param('tripId') tripId: string,
    @Body() dto: { description: string },
  ) {
    return this.notificationsService.sendBreakdownAlert(tripId, dto.description);
  }

  @Post('trips/:tripId/transfer')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send transfer alert' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async sendTransfer(
    @Param('tripId') tripId: string,
    @Body() dto: { rescueTripId: string },
  ) {
    return this.notificationsService.sendTransferAlert(tripId, dto.rescueTripId);
  }
}