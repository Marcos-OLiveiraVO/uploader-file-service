import { IStorageRepository } from '@shared/external-modules/Storage/interfaces/IStorageRepository';
import { IUploaderFileData } from '../interfaces/uploaderRequest';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UploadFileUseCase {
  constructor(private storageRepository: IStorageRepository) {}

  async execute(data: IUploaderFileData): Promise<void> {
    // return await this.storageRepository.uploadFile(data);
  }
}
