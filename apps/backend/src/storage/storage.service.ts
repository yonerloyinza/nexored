import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import * as sharp from 'sharp';
import { v4 as uuidv4 } from 'uuid';
import { InsforgeStorageService } from '../insforge/insforge-storage.service';

@Injectable()
export class StorageService {
  private s3Client: S3Client;
  private bucket: string;
  private publicUrl: string;
  private useInsforge: boolean;

  constructor(
    private configService: ConfigService,
    private insforgeStorage: InsforgeStorageService,
  ) {
    this.useInsforge = this.configService.get<string>('USE_INSFORGE_STORAGE') === 'true';
    const endpoint = this.configService.get<string>('S3_ENDPOINT') || 'http://localhost:9000';
    const region = this.configService.get<string>('S3_REGION') || 'us-east-1';
    const accessKeyId = this.configService.get<string>('S3_ACCESS_KEY') || 'nexored';
    const secretAccessKey = this.configService.get<string>('S3_SECRET_KEY') || 'nexored-secret';
    this.bucket = this.configService.get<string>('S3_BUCKET') || 'nexored';
    this.publicUrl = this.configService.get<string>('S3_PUBLIC_URL') || `http://localhost:9000/${this.bucket}`;

    // Ensure bucket exists
    this.ensureBucket().catch(() => {});

    this.s3Client = new S3Client({
      endpoint,
      region,
      credentials: { accessKeyId, secretAccessKey },
      forcePathStyle: true,
    });
  }

  private async ensureBucket(): Promise<void> {
    try {
      const { HeadBucketCommand } = await import('@aws-sdk/client-s3');
      await this.s3Client.send(new HeadBucketCommand({ Bucket: this.bucket }));
    } catch {
      try {
        const { CreateBucketCommand } = await import('@aws-sdk/client-s3');
        await this.s3Client.send(new CreateBucketCommand({ Bucket: this.bucket }));
      } catch {
        // Bucket might already exist
      }
    }
  }

  async uploadImage(file: Express.Multer.File, folder: string = 'items'): Promise<string> {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedMimes.includes(file.mimetype)) {
      throw new BadRequestException('Invalid image format. Allowed: JPEG, PNG, WebP, GIF');
    }

    const webpBuffer = await sharp(file.buffer)
      .webp({ quality: 80, effort: 4 })
      .resize(1200, 1200, { fit: 'inside', withoutEnlargement: true })
      .toBuffer();

    const key = `${folder}/${uuidv4()}.webp`;

    if (this.useInsforge) {
      const result = await this.insforgeStorage.uploadFile({
        bucket: this.bucket,
        path: key,
        file: webpBuffer,
        contentType: 'image/webp',
        cacheControl: 'public, max-age=31536000, immutable',
      });
      return `${this.publicUrl}/${result.name}`;
    }

    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: webpBuffer,
        ContentType: 'image/webp',
        CacheControl: 'public, max-age=31536000, immutable',
      }),
    );

    return `${this.publicUrl}/${key}`;
  }

  async uploadDocument(file: Express.Multer.File, folder: string = 'documents'): Promise<string> {
    const allowedMimes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
    if (!allowedMimes.includes(file.mimetype)) {
      throw new BadRequestException('Invalid document format. Allowed: PDF, JPEG, PNG, WebP');
    }

    const key = `${folder}/${uuidv4()}-${file.originalname}`;

    if (this.useInsforge) {
      const result = await this.insforgeStorage.uploadFile({
        bucket: this.bucket,
        path: key,
        file: file.buffer,
        contentType: file.mimetype,
        cacheControl: 'public, max-age=31536000, immutable',
      });
      return `${this.publicUrl}/${result.name}`;
    }

    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
        CacheControl: 'public, max-age=31536000, immutable',
      }),
    );

    return `${this.publicUrl}/${key}`;
  }

  async uploadChatImage(file: Express.Multer.File): Promise<string> {
    const webpBuffer = await sharp(file.buffer)
      .webp({ quality: 70, effort: 4 })
      .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
      .toBuffer();

    const key = `chat/${uuidv4()}.webp`;

    if (this.useInsforge) {
      const result = await this.insforgeStorage.uploadFile({
        bucket: this.bucket,
        path: key,
        file: webpBuffer,
        contentType: 'image/webp',
        cacheControl: 'public, max-age=31536000, immutable',
      });
      return `${this.publicUrl}/${result.name}`;
    }

    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: webpBuffer,
        ContentType: 'image/webp',
        CacheControl: 'public, max-age=31536000, immutable',
      }),
    );

    return `${this.publicUrl}/${key}`;
  }

  async uploadTicketPdf(pdfBuffer: Buffer, orderId: string): Promise<string> {
    const key = `tickets/${orderId}.pdf`;

    if (this.useInsforge) {
      const result = await this.insforgeStorage.uploadFile({
        bucket: this.bucket,
        path: key,
        file: pdfBuffer,
        contentType: 'application/pdf',
        cacheControl: 'private, max-age=3600',
      });
      return `${this.publicUrl}/${result.name}`;
    }

    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: pdfBuffer,
        ContentType: 'application/pdf',
        CacheControl: 'private, max-age=3600',
      }),
    );

    return `${this.publicUrl}/${key}`;
  }

  async getSignedUrl(key: string, expiresIn: number = 3600): Promise<string> {
    if (this.useInsforge) {
      const result = await this.insforgeStorage.createSignedUrl({
        bucket: this.bucket,
        path: key,
        expiresIn,
      });
      return result.signedUrl;
    }

    const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
    return getSignedUrl(this.s3Client, command, { expiresIn });
  }

  async deleteFile(key: string): Promise<void> {
    if (this.useInsforge) {
      await this.insforgeStorage.deleteFile(this.bucket, key);
      return;
    }

    await this.s3Client.send(
      new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
    );
  }

  extractKey(url: string): string {
    const base = `${this.publicUrl}/`;
    if (url.startsWith(base)) {
      return url.slice(base.length);
    }
    return url;
  }
}