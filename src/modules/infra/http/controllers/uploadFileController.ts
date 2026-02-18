import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ValidateFilePipe } from '@shared/utils/pipes/validateFile';
import { Express } from 'express';
import { UploadFileUseCase } from 'modules/application/use-cases/UploadFileUseCase';

@Controller('/upload')
export class UploadFileController {
  constructor(private uploadFileUseCase: UploadFileUseCase) {}

  @Post('/image')
  @UseInterceptors(FileInterceptor('file'))
  async handler(@UploadedFile(new ValidateFilePipe()) data: Express.Multer.File): Promise<void> {
    return await this.uploadFileUseCase.execute(data);
  }
}
