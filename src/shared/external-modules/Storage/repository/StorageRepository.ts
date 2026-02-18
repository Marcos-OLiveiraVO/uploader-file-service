import { S3Client, PutObjectCommand, PutObjectCommandInput } from '@aws-sdk/client-s3';
import { IStorageRepository, StorageInput } from '../interfaces/IStorageRepository';

export class StorageRepository implements IStorageRepository {
  constructor(private client: S3Client) {}

  async uploadFile(data: StorageInput): Promise<void> {
    const params: PutObjectCommandInput = {
      Bucket: data.bucketName,
      Key: data.data.originalname,
      Body: data.data.buffer,
      ContentType: data.data.mimetype,
    };

    await this.client.send(new PutObjectCommand(params));
  }
}
