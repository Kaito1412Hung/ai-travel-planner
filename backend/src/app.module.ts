import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin.module.js';
import { AuthModule } from './auth/auth.module.js';
import { DatabaseModule } from './database/database.module.js';
import { HealthModule } from './health/health.module.js';

/** Module gốc: mỗi chức năng là một module, thêm vào imports là chạy */
@Module({ imports: [DatabaseModule, HealthModule, AuthModule, AdminModule] })
export class AppModule {}
