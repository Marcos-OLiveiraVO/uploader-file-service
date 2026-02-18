export abstract class IStorageRepository {
  abstract uploadFile(data: StorageInput): Promise<void>;
}

export interface StorageInput {
  bucketName: string;
  data: Express.Multer.File;
}
