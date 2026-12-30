import { Body, Controller, Get, HttpCode, Ip, Post, Res, UseGuards } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { ZodBody } from '../common/api-body.js';
import { ZodPipe } from '../common/zod.pipe.js';
import type { User } from '../users/user.types.js';
import { AUTH_COOKIE, clearCookieOptions, setCookieOptions } from './auth.cookie.js';
import { AuthGuard } from './auth.guard.js';
import { type LoginDto, loginSchema, type RegisterDto, registerSchema } from './auth.schema.js';
import { AuthService } from './auth.service.js';
import { CurrentUser } from './current-user.decorator.js';

@ApiTags('Tài khoản')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Đăng ký, xong là đăng nhập luôn' })
  @ZodBody(registerSchema, { name: 'Nguyễn Văn A', email: 'a@example.com', password: 'matkhau123' })
  @ApiResponse({ status: 201, description: 'Đã tạo tài khoản, vé nằm trong cookie' })
  @ApiResponse({ status: 400, description: 'Dữ liệu chưa hợp lệ' })
  @ApiResponse({ status: 409, description: 'Email đã được đăng ký' })
  async register(
    @Body(new ZodPipe(registerSchema)) body: RegisterDto,
    // passthrough: mình chỉ mượn res để đặt cookie, NestJS vẫn tự trả dữ liệu
    @Res({ passthrough: true }) res: Response,
  ) {
    const { user, token } = await this.auth.register(body);
    res.cookie(AUTH_COOKIE, token, setCookieOptions);
    return { user };
  }

  @Post('login')
  @HttpCode(200) // POST mặc định trả 201 (đã tạo), đăng nhập không tạo gì nên trả 200
  @ApiOperation({ summary: 'Đăng nhập' })
  @ZodBody(loginSchema, { email: 'a@example.com', password: 'matkhau123' })
  @ApiResponse({ status: 200, description: 'Đúng, vé nằm trong cookie' })
  @ApiResponse({ status: 401, description: 'Email hoặc mật khẩu không đúng' })
  @ApiResponse({ status: 403, description: 'Tài khoản đã bị khoá' })
  @ApiResponse({ status: 429, description: 'Sai quá 5 lần trong 15 phút' })
  async login(
    @Body(new ZodPipe(loginSchema)) body: LoginDto,
    @Ip() ip: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { user, token } = await this.auth.login(body, ip);
    res.cookie(AUTH_COOKIE, token, setCookieOptions);
    return { user };
  }

  @Post('logout')
  @HttpCode(200)
  @ApiOperation({ summary: 'Đăng xuất trên thiết bị này' })
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(AUTH_COOKIE, clearCookieOptions);
    return { message: 'Đã đăng xuất' };
  }

  @Post('logout-all')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @ApiCookieAuth()
  @ApiOperation({ summary: 'Đăng xuất mọi thiết bị' })
  @ApiResponse({ status: 401, description: 'Chưa đăng nhập' })
  async logoutAll(@CurrentUser() user: User, @Res({ passthrough: true }) res: Response) {
    await this.auth.logoutAll(user.id);
    res.clearCookie(AUTH_COOKIE, clearCookieOptions);
    return { message: 'Đã đăng xuất mọi thiết bị' };
  }

  @Get('me')
  @UseGuards(AuthGuard)
  @ApiCookieAuth()
  @ApiOperation({ summary: 'Thông tin của mình' })
  @ApiResponse({ status: 401, description: 'Chưa đăng nhập' })
  me(@CurrentUser() user: User) {
    return { user };
  }
}
