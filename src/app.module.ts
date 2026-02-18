import { Module } from '@nestjs/common';
import { DatabaseModule } from '@shared/database/database.module';
import { StorageModule } from '@shared/external-modules/Storage/storage.module';

@Module({
  imports: [DatabaseModule, StorageModule],
})
export class AppModule {}
