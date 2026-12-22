import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './database.service.js';

/** @Global: module khác dùng được DatabaseService ngay, không phải import lại từng nơi */
@Global()
@Module({ providers: [DatabaseService], exports: [DatabaseService] })
export class DatabaseModule {}
