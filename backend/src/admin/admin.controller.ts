import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { RequireRole } from '../auth/require-role.decorator.js';
import { UsersService } from '../users/users.service.js';

/** Dán @RequireRole ở đây = mọi API trong controller này chỉ admin vào được */
@ApiTags('Quản trị')
@RequireRole('admin')
@Controller('admin')
export class AdminController {
  constructor(private readonly users: UsersService) {}

  @Get('users')
  @ApiOperation({ summary: '50 tài khoản mới nhất' })
  async listUsers() {
    return { users: await this.users.findLatest(50) };
  }
}
