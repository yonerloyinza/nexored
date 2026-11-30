import { Module } from '@nestjs/common';
import { StorageService } from './storage.service';
import { StorageController } from './storage.controller';
import { ConfigModule } from '@nestjs/config';
import { InsforgeModule } from '../insforge/insforge.module';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';

@Module({
  imports: [ConfigModule, InsforgeModule],
  controllers: [StorageController],
  providers: [BusinessScopeGuard, StorageService],
  exports: [StorageService],
})
export class StorageModule {}