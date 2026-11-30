import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SyncService } from './sync.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators';

@ApiTags('Sync')
@Controller('sync')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class SyncController {
  constructor(private syncService: SyncService) {}

  @Post('batch')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Batch sync offline events' })
  async processBatch(
    @CurrentUser('id') userId: string,
    @Body() dto: {
      events: {
        clientSyncId: string;
        entityType: string;
        entityId: string;
        operation: 'create' | 'update' | 'delete';
        payload: any;
        deviceTimestamp: string;
      }[];
    },
  ) {
    return this.syncService.processBatch(dto.events);
  }

  @Get('status')
  @ApiOperation({ summary: 'Get sync status' })
  async getStatus(@CurrentUser('id') userId: string) {
    return this.syncService.getSyncStatus(userId);
  }
}