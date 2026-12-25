import { Controller, Get, Header, NotFoundException, Param, StreamableFile } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { idSchema } from '../admin/admin.schema.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { UsersService } from '../users/users.service.js';

/** Trả tấm ảnh đại diện, ai cũng xem được */
@ApiTags('Hồ sơ')
@Controller('avatars')
export class AvatarsController {
  constructor(private readonly users: UsersService) {}

  @Get(':id')
  // Đổi ảnh là địa chỉ đổi theo (?v=...), nên trình duyệt giữ ảnh cũ bao lâu cũng được
  @Header('Cache-Control', 'public, max-age=31536000, immutable')
  @Header('X-Content-Type-Options', 'nosniff') // chỉ được coi là ảnh, trình duyệt không tự đoán thành trang web
  @ApiOperation({ summary: 'Ảnh đại diện của một tài khoản' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 404, description: 'Chưa có ảnh' })
  async show(@Param('id', new ZodPipe(idSchema)) id: number) {
    const image = await this.users.findAvatar(id);
    if (!image) throw new NotFoundException('Chưa có ảnh đại diện');
    return new StreamableFile(image, { type: 'image/jpeg' });
  }
}
