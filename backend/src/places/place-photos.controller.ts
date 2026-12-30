import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  NotFoundException,
  Param,
  Post,
  StreamableFile,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { idSchema } from '../admin/admin.schema.js';
import { RequireRole } from '../auth/require-role.decorator.js';
import { ZodBody } from '../common/api-body.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { downloadImage } from './download-image.js';
import { PlacePhotosService } from './place-photos.service.js';
import { type PhotoLinkDto, photoLinkSchema } from './places.schema.js';

/** Trình duyệt đã thu nhỏ còn khoảng 1MB trước khi gửi */
const MAX_BYTES = 4 * 1024 * 1024;
/** Mọi file JPEG đều bắt đầu bằng 3 byte này, không có là file khác đội lốt */
const JPEG_START = Buffer.from([0xff, 0xd8, 0xff]);

/** Ảnh địa điểm tải từ máy: admin tải lên, ai cũng xem được */
@Controller()
export class PlacePhotosController {
  constructor(private readonly photos: PlacePhotosService) {}

  @Post('admin/place-photos')
  @RequireRole('admin')
  @UseInterceptors(FileInterceptor('image', { limits: { fileSize: MAX_BYTES, files: 1 } }))
  @ApiTags('Quản trị')
  @ApiOperation({ summary: 'Tải ảnh địa điểm lên (JPEG), trả về mã để điền vào ô photo' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { image: { type: 'string', format: 'binary' } } } })
  @ApiResponse({ status: 201, description: 'Đã lưu ảnh' })
  @ApiResponse({ status: 400, description: 'Không phải ảnh JPEG' })
  @ApiResponse({ status: 413, description: 'Ảnh nặng hơn 4MB' })
  async upload(@UploadedFile() file?: { buffer: Buffer }) {
    if (!file?.buffer.subarray(0, 3).equals(JPEG_START)) throw new BadRequestException('Ảnh chưa đúng');
    return { photo: await this.photos.add(file.buffer) };
  }

  /** Trình duyệt không tự đọc được ảnh của trang khác, nên nhờ backend tải về. Nhận xong nó thu nhỏ rồi gọi API ở trên */
  @Post('admin/place-photos/from-link')
  @HttpCode(200)
  @RequireRole('admin')
  // Nội dung do trang lạ trả về nên chỉ coi là một cục dữ liệu, không cho trình duyệt mở như trang web
  @Header('X-Content-Type-Options', 'nosniff')
  @ApiTags('Quản trị')
  @ApiOperation({ summary: 'Tải hộ ảnh từ một địa chỉ bất kỳ, chưa lưu' })
  @ZodBody(photoLinkSchema, { link: 'https://example.com/anh.jpg' })
  @ApiResponse({ status: 200, description: 'Tấm ảnh' })
  @ApiResponse({ status: 400, description: 'Không lấy được ảnh từ địa chỉ này' })
  async fromLink(@Body(new ZodPipe(photoLinkSchema)) { link }: PhotoLinkDto) {
    return new StreamableFile(await downloadImage(link), { type: 'application/octet-stream' });
  }

  @Get('place-photos/:id')
  // Mỗi ảnh một mã, đổi ảnh là mã khác, nên trình duyệt giữ ảnh bao lâu cũng được
  @Header('Cache-Control', 'public, max-age=31536000, immutable')
  @Header('X-Content-Type-Options', 'nosniff')
  @ApiTags('Địa điểm')
  @ApiOperation({ summary: 'Ảnh địa điểm admin tải lên' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 404, description: 'Không có ảnh này' })
  async show(@Param('id', new ZodPipe(idSchema)) id: number) {
    const image = await this.photos.find(id);
    if (!image) throw new NotFoundException('Không có ảnh này');
    return new StreamableFile(image, { type: 'image/jpeg' });
  }
}
