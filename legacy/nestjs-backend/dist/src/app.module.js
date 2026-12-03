"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./auth/auth.module");
const business_module_1 = require("./business/business.module");
const items_module_1 = require("./items/items.module");
const orders_module_1 = require("./orders/orders.module");
const wallet_module_1 = require("./wallet/wallet.module");
const chat_module_1 = require("./chat/chat.module");
const realtime_module_1 = require("./realtime/realtime.module");
const storage_module_1 = require("./storage/storage.module");
const cache_module_1 = require("./common/cache/cache.module");
const insforge_module_1 = require("./insforge/insforge.module");
const health_module_1 = require("./health/health.module");
const pdf_module_1 = require("./pdf/pdf.module");
const public_module_1 = require("./public/public.module");
const agent_landing_module_1 = require("./agent-landing/agent-landing.module");
const trips_module_1 = require("./trips/trips.module");
const copilot_module_1 = require("./copilot/copilot.module");
const sync_module_1 = require("./sync/sync.module");
const gps_module_1 = require("./gps/gps.module");
const trip_messages_module_1 = require("./trip-messages/trip-messages.module");
const parcels_module_1 = require("./parcels/parcels.module");
const reviews_module_1 = require("./reviews/reviews.module");
const transfers_module_1 = require("./transfers/transfers.module");
const notifications_module_1 = require("./notifications/notifications.module");
const agents_module_1 = require("./agents/agents.module");
const commissions_module_1 = require("./commissions/commissions.module");
const bookings_module_1 = require("./bookings/bookings.module");
const throttler_1 = require("@nestjs/throttler");
const core_1 = require("@nestjs/core");
const throttler_2 = require("@nestjs/throttler");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: ['.env.local', '.env'],
            }),
            insforge_module_1.InsforgeModule.forRoot({
                endpoint: process.env.INSFORGE_ENDPOINT || 'http://localhost:8080',
                apiKey: process.env.INSFORGE_API_KEY || '',
                projectId: process.env.INSFORGE_PROJECT_ID || '',
                enableAuth: true,
                enableStorage: true,
                enableRealtime: true,
                enableFunctions: true,
            }),
            throttler_1.ThrottlerModule.forRoot([{
                    ttl: 60000,
                    limit: 100,
                }]),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            business_module_1.BusinessModule,
            items_module_1.ItemsModule,
            orders_module_1.OrdersModule,
            wallet_module_1.WalletModule,
            chat_module_1.ChatModule,
            realtime_module_1.RealtimeModule,
            storage_module_1.StorageModule,
            cache_module_1.CacheModule,
            health_module_1.HealthModule,
            pdf_module_1.PdfModule,
            public_module_1.PublicModule,
            agent_landing_module_1.AgentLandingModule,
            trips_module_1.TripsModule,
            bookings_module_1.BookingsModule,
            copilot_module_1.CopilotModule,
            sync_module_1.SyncModule,
            gps_module_1.GpsModule,
            trip_messages_module_1.TripMessagesModule,
            notifications_module_1.NotificationsModule,
            parcels_module_1.ParcelsModule,
            reviews_module_1.ReviewsModule,
            transfers_module_1.TransfersModule,
            agents_module_1.AgentsModule,
            commissions_module_1.CommissionsModule,
        ],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_2.ThrottlerGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map