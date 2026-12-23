import {
  applyDecorators,
  type CanActivate,
  type ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ApiCookieAuth, ApiResponse } from '@nestjs/swagger';
import type { User } from '../users/user.types.js';
import { AuthGuard, type AuthRequest } from './auth.guard.js';

const ROLE_KEY = 'role';

/** Bảo vệ thứ hai: đã đăng nhập rồi, nhưng có đúng vai trò không? Sai thì 403 */
@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    // Đọc cái nhãn @RequireRole('...') dán trên hàm hoặc trên cả controller
    const role = this.reflector.getAllAndOverride<User['role']>(ROLE_KEY, [context.getHandler(), context.getClass()]);
    const { user } = context.switchToHttp().getRequest<AuthRequest>();
    if (!role || user?.role !== role) throw new ForbiddenException('Bạn không có quyền làm việc này');
    return true;
  }
}

/**
 * Chỉ cho đúng vai trò vào, VD @RequireRole('admin'). Dán lên 1 hàm hoặc cả controller.
 * Gộp sẵn 2 bảo vệ theo đúng thứ tự nên không lo quên: chưa đăng nhập → 401, sai vai trò → 403.
 */
export function RequireRole(role: User['role']) {
  return applyDecorators(
    SetMetadata(ROLE_KEY, role),
    UseGuards(AuthGuard, RoleGuard),
    ApiCookieAuth(),
    ApiResponse({ status: 401, description: 'Chưa đăng nhập' }),
    ApiResponse({ status: 403, description: 'Không đủ quyền' }),
  );
}
