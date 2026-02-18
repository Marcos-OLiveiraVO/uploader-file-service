import { Module } from '@nestjs/common';
import { IStorageRepository } from './interfaces/IStorageRepository';
import { S3Client } from '@aws-sdk/client-s3';
import { StorageRepository } from './repository/StorageRepository';

@Module({
  imports: [],
  providers: [
    { provide: IStorageRepository, useClass: StorageRepository },
    {
      provide: S3Client,
      useFactory: () => {
        return new S3Client({
          region: process.env.AWS_REGION,
          credentials: {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
          },
        });
      },
    },
  ],
})
export class StorageModule {}
