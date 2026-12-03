"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaExtension = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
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
let PrismaExtension = class PrismaExtension {
    constructor() {
        this.currentBusinessId = null;
    }
    setBusinessId(businessId) {
        this.currentBusinessId = businessId;
    }
    getBusinessId() {
        return this.currentBusinessId;
    }
    middleware() {
        return client_1.Prisma.defineExtension({
            name: 'multi-tenant',
            query: {
                $allModels: {
                    async $allOperations({ model, operation, args, query }) {
                        if (SYSTEM_MODELS.has(model)) {
                            return query(args);
                        }
                        if (!TENANT_MODELS.has(model)) {
                            return query(args);
                        }
                        const businessId = this.currentBusinessId;
                        if (!businessId) {
                            throw new Error(`Missing business_id context for model ${model}. ` +
                                'Ensure BusinessScopeGuard is applied and sets the business context.');
                        }
                        if (operation === 'create') {
                            const createArgs = args;
                            if (createArgs.data) {
                                createArgs.data = { ...createArgs.data, business_id: businessId };
                            }
                        }
                        if (operation === 'createMany') {
                            const createManyArgs = args;
                            if (createManyArgs.data) {
                                createManyArgs.data = createManyArgs.data.map((d) => ({ ...d, business_id: businessId }));
                            }
                        }
                        const whereOps = ['findUnique', 'findFirst', 'findMany', 'update', 'updateMany', 'delete', 'deleteMany'];
                        if (whereOps.includes(operation)) {
                            const whereArgs = args;
                            if (whereArgs.where) {
                                whereArgs.where = { ...whereArgs.where, business_id: businessId };
                            }
                            else {
                                whereArgs.where = { business_id: businessId };
                            }
                        }
                        return query(args);
                    },
                },
            },
        });
    }
};
exports.PrismaExtension = PrismaExtension;
exports.PrismaExtension = PrismaExtension = __decorate([
    (0, common_1.Injectable)()
], PrismaExtension);
//# sourceMappingURL=prisma.extension.js.map