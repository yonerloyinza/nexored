import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { PrismaExtension } from './prisma.extension';

@Global()
@Module({
  providers: [PrismaService, PrismaExtension],
  exports: [PrismaService, PrismaExtension],
})
export class PrismaModule {}