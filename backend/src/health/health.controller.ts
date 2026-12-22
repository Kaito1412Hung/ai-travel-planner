import { Controller, Get } from '@nestjs/common';

/** GET /api/health → kiểm tra server còn sống không */
@Controller('health')
export class HealthController {
  @Get()
  check() {
    return { status: 'ok' };
  }
}
