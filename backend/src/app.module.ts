import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { HealthModule } from './health/health.module.js';

/** Module gốc: mỗi chức năng là một module, thêm vào imports là chạy */
@Module({ imports: [DatabaseModule, HealthModule] })
export class AppModule {}
