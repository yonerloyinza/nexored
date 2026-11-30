import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser, CurrentBusinessId, CurrentUserRole, IdempotencyKey } from '../common/decorators';
import { Role, ChatParticipantRole } from '@prisma/client';

@ApiTags('Chat')
@Controller('businesses/:businessId/chat')
@UseGuards(JwtAuthGuard, BusinessScopeGuard)
@ApiBearerAuth()
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Get('orders/:orderId')
  @ApiOperation({ summary: 'Get chat thread for an order' })
  @ApiParam({ name: 'orderId', type: 'string' })
  async getOrderChat(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @Param('orderId') orderId: string,
  ) {
    const participantRole = this.mapRoleToParticipant(role);
    return this.chatService.getThreadByOrder(businessId, orderId, userId, participantRole);
  }

  @Get('threads/:threadId')
  @ApiOperation({ summary: 'Get chat thread by ID' })
  @ApiParam({ name: 'threadId', type: 'string' })
  async getThread(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @Param('threadId') threadId: string,
  ) {
    const participantRole = this.mapRoleToParticipant(role);
    return this.chatService.getThread(businessId, threadId, userId, participantRole);
  }

  @Get('threads/:threadId/messages')
  @ApiOperation({ summary: 'Get messages for a thread' })
  @ApiParam({ name: 'threadId', type: 'string' })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async getMessages(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @Param('threadId') threadId: string,
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    const participantRole = this.mapRoleToParticipant(role);
    return this.chatService.getMessages(businessId, threadId, userId, participantRole, take, cursor);
  }

  @Post('threads/:threadId/messages')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Send a message' })
  @ApiParam({ name: 'threadId', type: 'string' })
  async sendMessage(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @Param('threadId') threadId: string,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: { content: string; mediaUrl?: string; mediaType?: string },
  ) {
    const participantRole = this.mapRoleToParticipant(role);
    return this.chatService.sendMessage(businessId, threadId, userId, participantRole, dto.content, dto.mediaUrl, dto.mediaType);
  }

  @Patch('threads/:threadId/read')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark thread as read' })
  @ApiParam({ name: 'threadId', type: 'string' })
  async markAsRead(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @Param('threadId') threadId: string,
  ) {
    await this.chatService.markAsRead(businessId, threadId, userId);
    return { success: true };
  }

  // ============================================
  // BROADCASTS (Owner only)
  // ============================================

  @Post('broadcast')
  @UseGuards(RolesGuard)
  @Roles('OWNER')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Send broadcast message to all agents/couriers' })
  async createBroadcast(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: { title: string; content: string; mediaUrl?: string },
  ) {
    return this.chatService.createBroadcast(businessId, userId, dto.title, dto.content, dto.mediaUrl);
  }

  @Get('broadcast')
  @ApiOperation({ summary: 'Get broadcast messages (for agents/couriers)' })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async getBroadcasts(
    @CurrentBusinessId() businessId: string,
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    return this.chatService.getBroadcasts(businessId, take, cursor);
  }

  private mapRoleToParticipant(role: Role): ChatParticipantRole {
    switch (role) {
      case 'OWNER':
      case 'CASHIER':
        return 'BUSINESS';
      case 'AGENT':
        return 'AGENT';
      case 'COURIER':
        return 'AGENT'; // Couriers participate as AGENT in order chats
      default:
        return 'CUSTOMER';
    }
  }
}