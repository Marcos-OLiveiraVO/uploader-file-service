import { S3Client, PutObjectCommand, PutObjectCommandInput } from '@aws-sdk/client-s3';
import { IStorageRepository, StorageInput } from '../interfaces/IStorageRepository';

export class StorageRepository implements IStorageRepository {
  constructor(private client: S3Client) {}

  async uploadFile(data: StorageInput): Promise<void> {
    const params: PutObjectCommandInput = {
      Bucket: data.bucketName,
      Key: data.file.originalname,
      Body: data.file.buffer,
      ContentType: data.file.mimetype,
    };

    await this.client.send(new PutObjectCommand(params));
  }
}
