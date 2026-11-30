import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { ChatGateway } from './chat.gateway';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { RealtimeModule } from '../realtime/realtime.module';

@Module({
  imports: [PrismaModule, AuthModule, RealtimeModule],
  controllers: [ChatController],
  providers: [BusinessScopeGuard, ChatService, ChatGateway],
  exports: [ChatService, ChatGateway],
})
export class ChatModule {}