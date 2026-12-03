import { Module } from '@nestjs/common';
import { AgentLandingController } from './agent-landing.controller';
import { AgentLandingService } from './agent-landing.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [AgentLandingController],
  providers: [AgentLandingService],
  exports: [AgentLandingService],
})
export class AgentLandingModule {}