import { Module } from '@nestjs/common';
import { BookingsController, BookingsLookupController } from './bookings.controller';
import { BookingsService } from './bookings.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [BookingsController, BookingsLookupController],
  providers: [BookingsService],
  exports: [BookingsService],
})
export class BookingsModule {}