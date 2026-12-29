import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { UsersModule } from '../users/users.module.js';
import { AdminController } from './admin.controller.js';
import { AdminSeeder } from './admin.seeder.js';
import { DashboardService } from './dashboard.service.js';

@Module({
  imports: [AuthModule, UsersModule],
  controllers: [AdminController],
  providers: [AdminSeeder, DashboardService],
})
export class AdminModule {}
