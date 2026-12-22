import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

/** GET /api/health → kiểm tra server và database còn sống không */
@Controller('health')
export class HealthController {
  // Chỉ khai báo "cần DatabaseService", NestJS tự đưa vào (Dependency Injection)
  constructor(private readonly db: DatabaseService) {}

  @Get()
  async check() {
    if (!(await this.db.isConnected())) {
      throw new ServiceUnavailableException('Không kết nối được database');
    }
    return { status: 'ok', database: 'connected' };
  }
}
