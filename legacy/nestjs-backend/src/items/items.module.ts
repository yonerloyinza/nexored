import { Module } from '@nestjs/common';
import { ItemsController } from './items.controller';
import { ItemsService } from './items.service';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { StorageModule } from '../storage/storage.module';

@Module({
  imports: [PrismaModule, AuthModule, StorageModule],
  controllers: [ItemsController],
  providers: [BusinessScopeGuard, ItemsService],
  exports: [ItemsService],
})
export class ItemsModule {}