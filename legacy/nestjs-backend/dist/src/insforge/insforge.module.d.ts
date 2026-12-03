import { DynamicModule } from '@nestjs/common';
export interface InsforgeModuleOptions {
    endpoint: string;
    apiKey: string;
    projectId: string;
    enableAuth?: boolean;
    enableStorage?: boolean;
    enableRealtime?: boolean;
    enableFunctions?: boolean;
}
export declare class InsforgeModule {
    static forRoot(options: InsforgeModuleOptions): DynamicModule;
}
