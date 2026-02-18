import { Injectable, PipeTransform, UnprocessableEntityException } from '@nestjs/common';
import { Express } from 'express';
import multer from 'multer';

@Injectable()
export class ValidateFilePipe implements PipeTransform {
  transform(data: Express.Multer.File): void {
    const KILOBYTE = 1024;
    const MEGABYTE = KILOBYTE * KILOBYTE;

    const MIN_FILE_SIZE_BYTES = 1 * KILOBYTE;
    const MAX_IMAGE_SIZE_BYTES = 20 * MEGABYTE;
    const MAX_FILE_SIZE_BYTES = 50 * MEGABYTE;

    if (data.size < MIN_FILE_SIZE_BYTES) {
      throw new UnprocessableEntityException('File size is too small');
    }

    if (data.mimetype.startsWith('image') && data.size > MAX_IMAGE_SIZE_BYTES) {
      throw new UnprocessableEntityException('File image is too big');
    }

    if (!data.mimetype.startsWith('application/pdf') && data.size > MAX_FILE_SIZE_BYTES) {
      throw new UnprocessableEntityException('File is too big');
    }
  }
}
