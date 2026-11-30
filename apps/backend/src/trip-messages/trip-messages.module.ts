import { Module } from '@nestjs/common';
import { TripMessagesController, TerminalAlertsController } from './trip-messages.controller';
import { TripMessagesService } from './trip-messages.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [TripMessagesController, TerminalAlertsController],
  providers: [TripMessagesService],
  exports: [TripMessagesService],
})
export class TripMessagesModule {}