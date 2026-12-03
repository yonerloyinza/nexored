import { Module } from '@nestjs/common';
import { PdfService } from './pdf.service';
import { StorageModule } from '../storage/storage.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule, StorageModule],
  providers: [PdfService],
  exports: [PdfService],
})
export class PdfModule {}