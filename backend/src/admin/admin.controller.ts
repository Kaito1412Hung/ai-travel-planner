import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Patch } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { RequireRole } from '../auth/require-role.decorator.js';
import { ZodBody } from '../common/api-body.js';
import { ZodPipe } from '../common/zod.pipe.js';
import type { User } from '../users/user.types.js';
import { UsersService } from '../users/users.service.js';
import { idSchema, type RoleDto, roleSchema } from './admin.schema.js';
import { DashboardService } from './dashboard.service.js';

/** Dán @RequireRole ở đây = mọi API trong controller này chỉ admin vào được */
@ApiTags('Quản trị')
@RequireRole('admin')
@Controller('admin')
export class AdminController {
  constructor(
    private readonly users: UsersService,
    private readonly dashboard: DashboardService,
  ) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Số liệu tổng quan, 5 tài khoản và 5 chuyến đi mới nhất' })
  readDashboard() {
    return this.dashboard.read();
  }

  @Get('users')
  @ApiOperation({ summary: '50 tài khoản mới nhất' })
  async listUsers() {
    return { users: await this.users.findLatest(50) };
  }

  @Patch('users/:id/role')
  @ApiOperation({ summary: 'Cho hoặc gỡ quyền admin của người khác' })
  @ApiParam({ name: 'id', type: Number })
  @ZodBody(roleSchema, { role: 'admin' })
  @ApiResponse({ status: 200, description: 'Đã đổi, có hiệu lực ngay' })
  @ApiResponse({ status: 400, description: 'Vai trò lạ, hoặc đang tự đổi quyền của mình' })
  @ApiResponse({ status: 404, description: 'Không có tài khoản này' })
  async changeRole(
    @Param('id', new ZodPipe(idSchema)) id: number,
    @Body(new ZodPipe(roleSchema)) { role }: RoleDto,
    @CurrentUser() me: User,
  ) {
    // Chặn tự gỡ quyền: lỡ tay là không còn ai vào được trang quản lý
    if (id === me.id) throw new BadRequestException('Bạn không tự đổi quyền của mình được');
    const user = await this.users.setRole(id, role);
    if (!user) throw new NotFoundException('Không có tài khoản này');
    return { user };
  }
}
