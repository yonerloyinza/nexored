import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BusinessModule } from './business/business.module';
import { ItemsModule } from './items/items.module';
import { OrdersModule } from './orders/orders.module';
import { WalletModule } from './wallet/wallet.module';
import { ChatModule } from './chat/chat.module';
import { RealtimeModule } from './realtime/realtime.module';
import { StorageModule } from './storage/storage.module';
import { CacheModule } from './common/cache/cache.module';
import { InsforgeModule } from './insforge/insforge.module';
import { HealthModule } from './health/health.module';
import { PdfModule } from './pdf/pdf.module';
import { PublicModule } from './public/public.module';
import { AgentLandingModule } from './agent-landing/agent-landing.module';
import { TripsModule } from './trips/trips.module';
import { CopilotModule } from './copilot/copilot.module';
import { SyncModule } from './sync/sync.module';
import { GpsModule } from './gps/gps.module';
import { TripMessagesModule } from './trip-messages/trip-messages.module';
import { ParcelsModule } from './parcels/parcels.module';
import { ReviewsModule } from './reviews/reviews.module';
import { TransfersModule } from './transfers/transfers.module';
import { NotificationsModule } from './notifications/notifications.module';
import { AgentsModule } from './agents/agents.module';
import { CommissionsModule } from './commissions/commissions.module';
import { BookingsModule } from './bookings/bookings.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard } from '@nestjs/throttler';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    InsforgeModule.forRoot({
      endpoint: process.env.INSFORGE_ENDPOINT || 'http://localhost:8080',
      apiKey: process.env.INSFORGE_API_KEY || '',
      projectId: process.env.INSFORGE_PROJECT_ID || '',
      enableAuth: true,
      enableStorage: true,
      enableRealtime: true,
      enableFunctions: true,
    }),
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),
    PrismaModule,
    AuthModule,
    BusinessModule,
    ItemsModule,
    OrdersModule,
    WalletModule,
    ChatModule,
    RealtimeModule,
    StorageModule,
    CacheModule,
    HealthModule,
    PdfModule,
    PublicModule,
    AgentLandingModule,
    TripsModule,
    BookingsModule,
    CopilotModule,
    SyncModule,
    GpsModule,
    TripMessagesModule,
    NotificationsModule,
    ParcelsModule,
    ReviewsModule,
    TransfersModule,
    AgentsModule,
    CommissionsModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}