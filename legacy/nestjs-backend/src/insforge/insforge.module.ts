import { Module, Global, DynamicModule } from '@nestjs/common';
import { InsforgeService } from './insforge.service';
import { InsforgeAuthService } from './insforge-auth.service';
import { InsforgeStorageService } from './insforge-storage.service';
import { InsforgeRealtimeService } from './insforge-realtime.service';
import { InsforgeFunctionsService } from './insforge-functions.service';

export interface InsforgeModuleOptions {
  endpoint: string;
  apiKey: string;
  projectId: string;
  enableAuth?: boolean;
  enableStorage?: boolean;
  enableRealtime?: boolean;
  enableFunctions?: boolean;
}

@Global()
@Module({})
export class InsforgeModule {
  static forRoot(options: InsforgeModuleOptions): DynamicModule {
    return {
      module: InsforgeModule,
      providers: [
        {
          provide: 'INSFORGE_OPTIONS',
          useValue: options,
        },
        InsforgeService,
        InsforgeAuthService,
        InsforgeStorageService,
        InsforgeRealtimeService,
        InsforgeFunctionsService,
      ],
      exports: [
        InsforgeService,
        InsforgeAuthService,
        InsforgeStorageService,
        InsforgeRealtimeService,
        InsforgeFunctionsService,
      ],
    };
  }
}