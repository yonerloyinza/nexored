import { InsforgeService } from './insforge.service';
export interface EdgeFunction {
    id: string;
    name: string;
    slug: string;
    description?: string;
    runtime: 'deno' | 'node' | 'python';
    entry_point: string;
    source_code?: string;
    env_vars?: Record<string, string>;
    timeout?: number;
    memory_limit?: number;
    status: 'active' | 'inactive' | 'deploying' | 'error';
    created_at: string;
    updated_at: string;
    deployed_at?: string;
}
export interface FunctionDeployment {
    function_id: string;
    version: string;
    status: 'pending' | 'building' | 'deploying' | 'ready' | 'failed';
    logs?: string;
    url?: string;
}
export interface FunctionInvokeOptions {
    functionSlug: string;
    payload?: any;
    headers?: Record<string, string>;
    timeout?: number;
}
export interface FunctionLog {
    timestamp: string;
    level: 'info' | 'warn' | 'error' | 'debug';
    message: string;
    request_id?: string;
}
export interface CronJob {
    id: string;
    function_id: string;
    schedule: string;
    timezone?: string;
    enabled: boolean;
    next_run?: string;
    created_at: string;
    updated_at: string;
}
export declare class InsforgeFunctionsService {
    private insforge;
    constructor(insforge: InsforgeService);
    createFunction(functionData: Omit<EdgeFunction, 'id' | 'created_at' | 'updated_at' | 'status' | 'deployed_at'>): Promise<EdgeFunction>;
    getFunction(slug: string): Promise<EdgeFunction>;
    listFunctions(): Promise<EdgeFunction[]>;
    updateFunction(slug: string, updates: Partial<EdgeFunction>): Promise<EdgeFunction>;
    deleteFunction(slug: string): Promise<void>;
    deployFunction(slug: string, sourceCode?: string): Promise<FunctionDeployment>;
    getDeploymentStatus(slug: string, version: string): Promise<FunctionDeployment>;
    listDeployments(slug: string): Promise<FunctionDeployment[]>;
    rollbackDeployment(slug: string, version: string): Promise<FunctionDeployment>;
    invokeFunction(options: FunctionInvokeOptions): Promise<any>;
    invokeFunctionAsync(functionSlug: string, payload?: any): Promise<{
        request_id: string;
    }>;
    getInvocationResult(requestId: string): Promise<any>;
    getFunctionLogs(slug: string, options?: {
        limit?: number;
        offset?: number;
        level?: string;
        since?: string;
    }): Promise<FunctionLog[]>;
    createCronJob(job: Omit<CronJob, 'id' | 'created_at' | 'updated_at' | 'next_run'>): Promise<CronJob>;
    getCronJob(id: string): Promise<CronJob>;
    listCronJobs(functionId?: string): Promise<CronJob[]>;
    updateCronJob(id: string, updates: Partial<CronJob>): Promise<CronJob>;
    deleteCronJob(id: string): Promise<void>;
    createTTLExpirationFunction(): Promise<EdgeFunction>;
    createSettlementReminderFunction(): Promise<EdgeFunction>;
    createReputationCalculationFunction(): Promise<EdgeFunction>;
    createCommissionReleaseFunction(): Promise<EdgeFunction>;
}
