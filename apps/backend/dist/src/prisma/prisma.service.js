"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_extension_1 = require("./prisma.extension");
let PrismaService = class PrismaService extends client_1.PrismaClient {
    constructor(extension) {
        super({
            log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
            errorFormat: 'pretty',
        });
        this.extension = extension;
        this.$extends(extension.middleware());
    }
    async onModuleInit() {
        await this.$connect();
    }
    async onModuleDestroy() {
        await this.$disconnect();
    }
    async enableShutdownHooks(app) {
        try {
            this.$on('beforeExit', async () => {
                await app.close();
            });
        }
        catch {
        }
    }
    async cleanDatabase() {
        if (process.env.NODE_ENV === 'production') {
            throw new Error('cleanDatabase not allowed in production');
        }
        const modelNames = [
            'user', 'business', 'businessMember', 'item', 'stockEvent',
            'order', 'orderItem', 'orderEvent', 'wallet', 'walletTransaction',
            'settlement', 'chatThread', 'chatParticipant', 'chatMessage',
            'broadcastMessage', 'refreshToken', 'otpVerification', 'securityEvent',
            'reputationScore',
        ];
        for (const modelName of modelNames) {
            const model = this[modelName];
            if (model?.deleteMany) {
                await model.deleteMany();
            }
        }
    }
};
exports.PrismaService = PrismaService;
exports.PrismaService = PrismaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_extension_1.PrismaExtension])
], PrismaService);
//# sourceMappingURL=prisma.service.js.map