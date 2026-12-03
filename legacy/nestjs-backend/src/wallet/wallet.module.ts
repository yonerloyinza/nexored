import { Module } from '@nestjs/common';
import { WalletController } from './wallet.controller';
import { WalletService } from './wallet.service';
import { SettlementService } from './settlement.service';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [WalletController],
  providers: [BusinessScopeGuard, WalletService, SettlementService],
  exports: [WalletService, SettlementService],
})
export class WalletModule {}