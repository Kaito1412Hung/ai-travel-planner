import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { AuthRequest } from './auth.guard.js';

/** Lấy người đang đăng nhập: me(@CurrentUser() user: User). Phải đi kèm @UseGuards(AuthGuard) */
export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext) => context.switchToHttp().getRequest<AuthRequest>().user,
);
