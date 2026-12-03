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
import { TripMessagesService } from './trip-messages.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';
import { MessageCategory, MessageTransport } from '@prisma/client';

@ApiTags('Trip Messages')
@Controller('trips/:tripId/messages')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TripMessagesController {
  constructor(private tripMessagesService: TripMessagesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Send trip message (broadcast or direct)' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async sendMessage(
    @Param('tripId') tripId: string,
    @CurrentUser('id') senderId: string,
    @Body() dto: {
      recipientId?: string;
      bookingId?: string;
      category: MessageCategory;
      transport: MessageTransport;
      content: string;
      countdownSeconds?: number;
      clientSyncId?: string;
    },
  ) {
    return this.tripMessagesService.sendMessage(tripId, senderId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get trip messages (filtered by role)' })
  @ApiParam({ name: 'tripId', type: 'string' })
  @ApiQuery({ name: 'category', required: false, enum: MessageCategory })
  @ApiQuery({ name: 'bookingId', required: false, type: String })
  @ApiQuery({ name: 'since', required: false, type: String })
  @ApiQuery({ name: 'take', required: false, type: Number })
  async getMessages(
    @Param('tripId') tripId: string,
    @CurrentUser('id') userId: string,
    @Query('category') category?: MessageCategory,
    @Query('bookingId') bookingId?: string,
    @Query('since') since?: string,
    @Query('take') take?: number,
  ) {
    return this.tripMessagesService.getMessages(tripId, userId, {
      category,
      bookingId,
      since: since ? new Date(since) : undefined,
      take,
    });
  }

  @Post('terminal-alert')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Send terminal departure alert' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async sendTerminalAlert(
    @Param('tripId') tripId: string,
    @CurrentUser('id') senderId: string,
    @Body() dto: {
      content: string;
      countdownSeconds: number;
      transport: MessageTransport;
    },
  ) {
    return this.tripMessagesService.sendTerminalAlert(tripId, senderId, dto);
  }

  @Post('sync')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sync BLE messages (offline)' })
  @ApiParam({ name: 'tripId', type: 'string' })
  async syncBleMessages(
    @Param('tripId') tripId: string,
    @Body() dto: {
      messages: {
        senderId: string;
        recipientId?: string;
        bookingId?: string;
        category: MessageCategory;
        content: string;
        clientSyncId: string;
        createdAt: string;
      }[];
    },
  ) {
    return this.tripMessagesService.syncBleMessages(tripId, dto.messages);
  }
}

// Separate controller for terminal alert acks
@Controller('terminal-alerts')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TerminalAlertsController {
  constructor(private tripMessagesService: TripMessagesService) {}

  @Post(':messageId/ack')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Acknowledge terminal alert' })
  @ApiParam({ name: 'messageId', type: 'string' })
  async acknowledgeAlert(
    @Param('messageId') messageId: string,
    @Body() dto: { bookingId: string; ackStatus: string; transport: MessageTransport },
  ) {
    return this.tripMessagesService.acknowledgeAlert(messageId, dto.bookingId, {
      ackStatus: dto.ackStatus,
      transport: dto.transport,
    });
  }

  @Get(':messageId/acks')
  @ApiOperation({ summary: 'Get alert acknowledgments' })
  @ApiParam({ name: 'messageId', type: 'string' })
  async getAlertAcks(@Param('messageId') messageId: string) {
    return this.tripMessagesService.getAlertAcks(messageId);
  }
}