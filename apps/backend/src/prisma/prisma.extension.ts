import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

// System models that don't require business_id filtering
const SYSTEM_MODELS = new Set([
  'User',
  'Role',
  'Business',
  'BusinessMember',
  'RefreshToken',
  'OtpVerification',
  'SecurityEvent',
  'ReputationScore',
]);

// Models that require business_id filtering
const TENANT_MODELS = new Set([
  'Item',
  'StockEvent',
  'Order',
  'OrderItem',
  'OrderEvent',
  'Wallet',
  'WalletTransaction',
  'Settlement',
  'ChatThread',
  'ChatParticipant',
  'ChatMessage',
  'BroadcastMessage',
]);

@Injectable()
export class PrismaExtension {
  private currentBusinessId: string | null = null;

  setBusinessId(businessId: string | null) {
    this.currentBusinessId = businessId;
  }

  getBusinessId(): string | null {
    return this.currentBusinessId;
  }

  middleware() {
    return Prisma.defineExtension({
      name: 'multi-tenant',
      query: {
        $allModels: {
          async $allOperations({ model, operation, args, query }) {
            // Skip system models
            if (SYSTEM_MODELS.has(model)) {
              return query(args);
            }

            // Only apply to tenant models
            if (!TENANT_MODELS.has(model)) {
              return query(args);
            }

            const businessId = this.currentBusinessId;
            if (!businessId) {
              throw new Error(
                `Missing business_id context for model ${model}. ` +
                'Ensure BusinessScopeGuard is applied and sets the business context.',
              );
            }

            // For create operations, inject business_id into data
            if (operation === 'create') {
              const createArgs = args as { data?: Record<string, unknown> };
              if (createArgs.data) {
                createArgs.data = { ...createArgs.data, business_id: businessId };
              }
            }

            // For createMany
            if (operation === 'createMany') {
              const createManyArgs = args as { data?: Record<string, unknown>[] };
              if (createManyArgs.data) {
                createManyArgs.data = createManyArgs.data.map((d) => ({ ...d, business_id: businessId }));
              }
            }

            // For find/update/delete operations, inject business_id into where
            const whereOps = ['findUnique', 'findFirst', 'findMany', 'update', 'updateMany', 'delete', 'deleteMany'];
            if (whereOps.includes(operation)) {
              const whereArgs = args as { where?: Record<string, unknown> };
              if (whereArgs.where) {
                whereArgs.where = { ...whereArgs.where, business_id: businessId };
              } else {
                whereArgs.where = { business_id: businessId };
              }
            }

            return query(args);
          },
        },
      },
    });
  }
}