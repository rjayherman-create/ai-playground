import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import multer from 'multer';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Persistent local uploads directory (fallback or standalone)
const LOCAL_UPLOADS_DIR = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(LOCAL_UPLOADS_DIR)) {
  fs.mkdirSync(LOCAL_UPLOADS_DIR, { recursive: true });
}

// Multer memory storage for direct processing & bucket dispatch
export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 } // 50 MB limit
});

export interface UploadResult {
  fileKey: string;
  url: string;
  originalName: string;
  mimeType: string;
  size: number;
  driver: 's3' | 'local';
}

class StorageBucketService {
  private s3Client: S3Client | null = null;
  private bucketName: string = '';
  private driver: 's3' | 'local' = 'local';

  constructor() {
    const isS3Configured = !!(
      process.env.S3_BUCKET_NAME &&
      process.env.S3_ACCESS_KEY_ID &&
      process.env.S3_SECRET_ACCESS_KEY
    );

    if (isS3Configured) {
      this.driver = 's3';
      this.bucketName = process.env.S3_BUCKET_NAME || '';
      this.s3Client = new S3Client({
        region: process.env.S3_REGION || 'us-east-1',
        endpoint: process.env.S3_ENDPOINT || undefined,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      });
      console.log(`🪣 Object Storage: Connected to Cloud Bucket "${this.bucketName}" (${this.driver})`);
    } else {
      this.driver = 'local';
      console.log(`🪣 Object Storage: Using Persistent Disk Storage at "${LOCAL_UPLOADS_DIR}" (${this.driver})`);
    }
  }

  public getStorageStatus() {
    return {
      driver: this.driver,
      bucketName: this.bucketName || 'local-persistent-volume',
      uploadsDir: LOCAL_UPLOADS_DIR,
      isConfigured: true
    };
  }

  public async saveFile(
    fileBuffer: Buffer,
    originalName: string,
    mimeType: string,
    folder: 'music' | 'pictures' | 'programs' | 'misc' = 'misc'
  ): Promise<UploadResult> {
    const ext = path.extname(originalName) || '';
    const cleanBase = path.basename(originalName, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    const fileKey = `${folder}/${Date.now()}_${cleanBase}${ext}`;

    if (this.driver === 's3' && this.s3Client) {
      try {
        await this.s3Client.send(
          new PutObjectCommand({
            Bucket: this.bucketName,
            Key: fileKey,
            Body: fileBuffer,
            ContentType: mimeType,
          })
        );

        const publicBase = process.env.S3_PUBLIC_URL || `https://${this.bucketName}.s3.amazonaws.com`;
        const url = `${publicBase.replace(/\/$/, '')}/${fileKey}`;

        return {
          fileKey,
          url,
          originalName,
          mimeType,
          size: fileBuffer.length,
          driver: 's3'
        };
      } catch (err: any) {
        console.error('Error uploading to S3, falling back to local disk:', err.message);
      }
    }

    // Local Disk Fallback
    const localPath = path.join(LOCAL_UPLOADS_DIR, fileKey.replace(/\//g, '_'));
    await fs.promises.writeFile(localPath, fileBuffer);
    const url = `/api/storage/files/${encodeURIComponent(fileKey.replace(/\//g, '_'))}`;

    return {
      fileKey: fileKey.replace(/\//g, '_'),
      url,
      originalName,
      mimeType,
      size: fileBuffer.length,
      driver: 'local'
    };
  }

  public async getLocalFilePath(fileKey: string): Promise<string | null> {
    const cleanKey = path.basename(fileKey);
    const target = path.join(LOCAL_UPLOADS_DIR, cleanKey);
    if (fs.existsSync(target)) {
      return target;
    }
    return null;
  }
}

export const storageBucketService = new StorageBucketService();
