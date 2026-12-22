import { type CanActivate, type ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import type { User } from '../users/user.types.js';
import { AUTH_COOKIE } from './auth.cookie.js';
import { AuthService } from './auth.service.js';

export type AuthRequest = Request & { user?: User };

/** Bảo vệ ở cửa: có vé hợp lệ mới được vào, không thì 401. Dùng: @UseGuards(AuthGuard) */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest<AuthRequest>();
    const token: unknown = req.cookies?.[AUTH_COOKIE];
    const user = typeof token === 'string' ? await this.auth.verifyToken(token) : null;
    if (!user) throw new UnauthorizedException('Bạn cần đăng nhập');
    req.user = user; // để @CurrentUser() lấy ra
    return true;
  }
}
