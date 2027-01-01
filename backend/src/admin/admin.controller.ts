import { Body, Controller, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { hashPassword } from '../auth/password.js';
import { RequireRole } from '../auth/require-role.decorator.js';
import { ZodBody } from '../common/api-body.js';
import { fieldError } from '../common/field-error.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { env } from '../config/env.js';
import type { Account, User } from '../users/user.types.js';
import { UsersService } from '../users/users.service.js';
import { type AccountDto, accountSchema, idSchema, type NewAccountDto, newAccountSchema } from './admin.schema.js';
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
  @ApiOperation({ summary: '50 tài khoản mới nhất, kèm số chuyến đi' })
  async listUsers() {
    return { users: await this.users.findLatestWithTrips(50) };
  }

  @Post('users')
  @ApiOperation({ summary: 'Thêm tài khoản, người đó đăng nhập được ngay bằng mật khẩu admin đặt' })
  @ZodBody(newAccountSchema, { name: 'Nguyễn Văn A', email: 'a@example.com', password: 'matkhau123', role: 'user' })
  @ApiResponse({ status: 201, description: 'Đã thêm' })
  @ApiResponse({ status: 400, description: 'Có ô chưa đúng, email đã có người dùng, hoặc không có vai trò này' })
  async addUser(@Body(new ZodPipe(newAccountSchema)) { password, ...data }: NewAccountDto) {
    const user = await this.users.create({ ...data, passwordHash: await hashPassword(password) });
    if (!user) throw fieldError('email', 'Email này đã có người dùng');
    const { id, name, email, avatarUrl, role, roleName, createdAt, lockedAt } = user; // bỏ mật khẩu và thông tin riêng tư
    return { user: { id, name, email, avatarUrl, role, roleName, createdAt, lockedAt } satisfies Account };
  }

  @Get('users/:id/trips')
  @ApiOperation({ summary: '5 chuyến đi mới tạo của một người, không có tên chuyến và ghi chú' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 404, description: 'Không có tài khoản này' })
  async listUserTrips(@Param('id', new ZodPipe(idSchema)) id: number) {
    found(await this.users.findById(id));
    return { trips: await this.dashboard.findLatestTrips(5, id) };
  }

  @Patch('users/:id')
  @ApiOperation({ summary: 'Sửa tài khoản: gửi ô nào thì sửa ô đó. Khoá hoặc đổi mật khẩu thì người đó bị đăng xuất' })
  @ApiParam({ name: 'id', type: Number })
  @ZodBody(accountSchema, {
    name: 'Nguyễn Văn A',
    email: 'a@example.com',
    role: 'user',
    locked: false,
    password: 'matkhau123',
  })
  @ApiResponse({ status: 200, description: 'Đã sửa, có hiệu lực ngay' })
  @ApiResponse({
    status: 400,
    description: 'Có ô chưa đúng, email đã có người dùng, không có vai trò này, hoặc tự khoá mình',
  })
  @ApiResponse({ status: 404, description: 'Không có tài khoản này' })
  async updateUser(
    @Param('id', new ZodPipe(idSchema)) id: number,
    @Body(new ZodPipe(accountSchema)) { password, ...data }: AccountDto,
    @CurrentUser() me: User,
  ) {
    if (id === me.id) {
      // Lỡ tay là không còn ai vào được trang quản lý
      if (data.role && data.role !== me.role) throw fieldError('role', 'Bạn không tự đổi quyền của mình được');
      if (data.locked) throw fieldError('locked', 'Bạn không tự khoá mình được');
      // Trang Hồ sơ có hỏi mật khẩu cũ, để ai mượn máy đang đăng nhập cũng không đổi được
      if (password) throw fieldError('password', 'Bạn đổi mật khẩu của mình ở trang Hồ sơ nhé');
    }
    const user = found(await this.users.findById(id));
    // Backend bật lên không thấy email này thì tạo lại một admin nữa (admin.seeder.ts)
    if (user.email === env.ADMIN_EMAIL && data.email && data.email !== user.email) {
      throw fieldError('email', 'Email này ghi trong file .env nên không đổi ở đây được');
    }
    const passwordHash = password && (await hashPassword(password));
    return { user: found(await this.users.updateAccount(id, { ...data, passwordHash })) };
  }
}

function found<T extends Account>(user: T | null) {
  if (!user) throw new NotFoundException('Không có tài khoản này');
  return user;
}
