import { Injectable, Logger, type OnApplicationBootstrap } from '@nestjs/common';
import { hashPassword } from '../auth/password.js';
import { env } from '../config/env.js';
import { UsersService } from '../users/users.service.js';

/** Backend bật lên thì tạo tài khoản admin theo ADMIN_EMAIL, ADMIN_PASSWORD trong .env, nếu chưa có */
@Injectable()
export class AdminSeeder implements OnApplicationBootstrap {
  private readonly logger = new Logger(AdminSeeder.name);

  constructor(private readonly users: UsersService) {}

  /** NestJS tự gọi khi khởi động xong */
  async onApplicationBootstrap() {
    const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = env;
    if (!email || !password) return;
    try {
      await this.createAdmin(email, password);
    } catch (err) {
      // Database chưa bật hoặc chưa tạo bảng: ghi lại, phần còn lại của backend vẫn chạy
      this.logger.error(`Chưa tạo được admin: ${(err as Error).message}`);
    }
  }

  async createAdmin(email: string, password: string) {
    const existing = await this.users.findByEmail(email);
    if (!existing) {
      await this.users.create({ name: 'Admin', email, passwordHash: await hashPassword(password), role: 'admin' });
      this.logger.log(`Đã tạo tài khoản admin ${email}`);
    } else if (existing.role !== 'admin') {
      // Không tự nâng quyền: có thể người lạ đã đăng ký trước bằng email này
      this.logger.warn(`${email} đã có người đăng ký và không phải admin. Muốn nâng quyền thì dùng lệnh make-admin`);
    }
  }
}
