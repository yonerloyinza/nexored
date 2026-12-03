import { Module } from '@nestjs/common';
import { TripsController } from './trips.controller';
import { TripsService } from './trips.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { RealtimeModule } from '../realtime/realtime.module';
import { StorageModule } from '../storage/storage.module';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';

@Module({
  imports: [PrismaModule, AuthModule, RealtimeModule, StorageModule],
  controllers: [TripsController],
  providers: [TripsService, BusinessScopeGuard],
  exports: [TripsService],
})
export class TripsModule {}