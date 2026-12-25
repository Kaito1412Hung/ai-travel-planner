import { Body, Controller, Delete, HttpCode, Ip, Post, Put, Res, UseGuards } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { AUTH_COOKIE, setCookieOptions } from '../auth/auth.cookie.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { AuthService } from '../auth/auth.service.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodBody } from '../common/api-body.js';
import { ZodPipe } from '../common/zod.pipe.js';
import type { User } from '../users/user.types.js';
import { UsersService } from '../users/users.service.js';
import {
  type AvatarDto,
  avatarSchema,
  type ChangePasswordDto,
  changePasswordSchema,
  type PreferencesDto,
  preferencesSchema,
  type ProfileDto,
  profileSchema,
} from './profile.schema.js';

/** Hồ sơ của chính mình. Mã tài khoản lấy từ vé đăng nhập, không nhận từ ngoài vào nên không sửa của người khác được */
@ApiTags('Hồ sơ')
@ApiCookieAuth()
@ApiResponse({ status: 400, description: 'Dữ liệu chưa hợp lệ' })
@ApiResponse({ status: 401, description: 'Chưa đăng nhập' })
@UseGuards(AuthGuard)
@Controller('profile')
export class ProfileController {
  constructor(
    private readonly users: UsersService,
    private readonly auth: AuthService,
  ) {}

  @Put()
  @ApiOperation({ summary: 'Sửa thông tin cá nhân' })
  @ZodBody(profileSchema, {
    name: 'Nguyễn Văn A',
    gender: 'male',
    birthday: '2004-05-20',
    city: 'Đà Nẵng',
    bio: 'Thích biển',
    phone: '0912345678',
  })
  async update(@Body(new ZodPipe(profileSchema)) body: ProfileDto, @CurrentUser() me: User) {
    return { user: await this.users.updateProfile(me.id, body) };
  }

  @Put('preferences')
  @ApiOperation({ summary: 'Sửa sở thích du lịch' })
  @ZodBody(preferencesSchema, { interests: ['bien', 'am-thuc'], pace: 'slow', budget: 'normal', diet: 'Ăn chay' })
  async updatePreferences(@Body(new ZodPipe(preferencesSchema)) body: PreferencesDto, @CurrentUser() me: User) {
    return { user: await this.users.updatePreferences(me.id, body) };
  }

  @Put('avatar')
  @ApiOperation({ summary: 'Đổi ảnh đại diện (JPEG dạng base64)' })
  @ZodBody(avatarSchema, { image: '/9j/4AAQSkZJRg==' })
  async updateAvatar(@Body(new ZodPipe(avatarSchema)) body: AvatarDto, @CurrentUser() me: User) {
    return { user: await this.users.setAvatar(me.id, body.image) };
  }

  @Delete('avatar')
  @ApiOperation({ summary: 'Gỡ ảnh đại diện' })
  async removeAvatar(@CurrentUser() me: User) {
    return { user: await this.users.removeAvatar(me.id) };
  }

  @Post('password')
  @HttpCode(200)
  @ApiOperation({ summary: 'Đổi mật khẩu, các thiết bị khác bị đăng xuất' })
  @ZodBody(changePasswordSchema, { currentPassword: 'matkhau123', newPassword: 'matkhau-moi-456' })
  @ApiResponse({ status: 429, description: 'Sai mật khẩu hiện tại quá 5 lần trong 15 phút' })
  async changePassword(
    @Body(new ZodPipe(changePasswordSchema)) body: ChangePasswordDto,
    @CurrentUser() me: User,
    @Ip() ip: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const token = await this.auth.changePassword(me, body, ip);
    res.cookie(AUTH_COOKIE, token, setCookieOptions); // vé mới cho thiết bị này, vé cũ đã hết dùng được
    return { message: 'Đã đổi mật khẩu' };
  }
}
