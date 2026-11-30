import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaExtension } from './prisma.extension';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor(private readonly extension: PrismaExtension) {
    super({
      log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
      errorFormat: 'pretty',
    });
    this.$extends(extension.middleware());
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  async enableShutdownHooks(app: any) {
    // beforeExit event may not be available in all Prisma versions
    try {
      (this as any).$on('beforeExit', async () => {
        await app.close();
      });
    } catch {
      // Ignore if not supported
    }
  }

  // Clean database for testing
  async cleanDatabase() {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('cleanDatabase not allowed in production');
    }
    // Use explicit model names instead of dynamic access
    const modelNames = [
      'user', 'business', 'businessMember', 'item', 'stockEvent',
      'order', 'orderItem', 'orderEvent', 'wallet', 'walletTransaction',
      'settlement', 'chatThread', 'chatParticipant', 'chatMessage',
      'broadcastMessage', 'refreshToken', 'otpVerification', 'securityEvent',
      'reputationScore',
    ];
    for (const modelName of modelNames) {
      const model = (this as any)[modelName];
      if (model?.deleteMany) {
        await model.deleteMany();
      }
    }
  }
}