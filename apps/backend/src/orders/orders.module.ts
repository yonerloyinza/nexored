import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { OrderStateMachine } from './order-state-machine.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { WalletModule } from '../wallet/wallet.module';
import { ChatModule } from '../chat/chat.module';
import { RealtimeModule } from '../realtime/realtime.module';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { PdfModule } from '../pdf/pdf.module';

@Module({
  imports: [PrismaModule, AuthModule, WalletModule, ChatModule, RealtimeModule, PdfModule],
  controllers: [OrdersController],
  providers: [OrdersService, OrderStateMachine, BusinessScopeGuard],
  exports: [OrdersService, OrderStateMachine],
})
export class OrdersModule {}