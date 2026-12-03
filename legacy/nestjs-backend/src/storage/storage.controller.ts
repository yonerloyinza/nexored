import {
  Controller,
  Post,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { StorageService } from './storage.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentBusinessId } from '../common/decorators';
import { Role } from '@prisma/client';

@ApiTags('Storage')
@Controller('businesses/:businessId/storage')
@UseGuards(JwtAuthGuard, BusinessScopeGuard)
@ApiBearerAuth()
export class StorageController {
  constructor(private storageService: StorageService) {}

  @Post('upload-image')
  @UseGuards(RolesGuard)
  @Roles('OWNER', 'AGENT')
  @UseInterceptors(FileInterceptor('file', {
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
      const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new BadRequestException('Invalid image format. Allowed: JPEG, PNG, WebP, GIF'), false);
      }
    },
  }))
  @ApiOperation({ summary: 'Upload an image (auto-converts to WebP)' })
  @ApiConsumes('multipart/form-data')
  async uploadImage(
    @CurrentBusinessId() businessId: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) throw new BadRequestException('No file provided');
    const url = await this.storageService.uploadImage(file, 'items');
    return { url };
  }

  @Post('upload-document')
  @UseGuards(RolesGuard)
  @Roles('OWNER', 'AGENT')
  @UseInterceptors(FileInterceptor('file', {
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
    fileFilter: (req, file, cb) => {
      const allowedMimes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
      if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new BadRequestException('Invalid document format. Allowed: PDF, JPEG, PNG, WebP'), false);
      }
    },
  }))
  @ApiOperation({ summary: 'Upload a document (PDF or image)' })
  @ApiConsumes('multipart/form-data')
  async uploadDocument(
    @CurrentBusinessId() businessId: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) throw new BadRequestException('No file provided');
    const url = await this.storageService.uploadDocument(file, 'documents');
    return { url };
  }

  @Post('upload-chat-image')
  @UseInterceptors(FileInterceptor('file', {
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
      const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new BadRequestException('Invalid image format'), false);
      }
    },
  }))
  @ApiOperation({ summary: 'Upload a chat image' })
  @ApiConsumes('multipart/form-data')
  async uploadChatImage(
    @CurrentBusinessId() businessId: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) throw new BadRequestException('No file provided');
    const url = await this.storageService.uploadChatImage(file);
    return { url };
  }
}