export abstract class IStorageRepository {
  abstract uploadFile(data: StorageInput): Promise<void>;
}

export interface StorageInput {
  bucketName: string;
  file: Express.Multer.File;
}
