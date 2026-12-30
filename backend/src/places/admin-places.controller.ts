import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RequireRole } from '../auth/require-role.decorator.js';
import { ZodBody } from '../common/api-body.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { type PlaceDto, placeSchema, slugSchema } from './places.schema.js';
import { PlacesService } from './places.service.js';

const EXAMPLE = {
  name: 'Cầu Rồng',
  city: 'da-nang',
  type: 'pho-cho',
  note: 'Cầu hình rồng bắc qua sông Hàn',
  photo: '1556161650-55f8bf3b5609',
  photoBy: 'Tên người chụp',
  license: '',
  lat: 16.0612,
  lng: 108.2272,
  best: 'Buổi tối',
  stay: '1 tiếng',
  ticket: 'Miễn phí',
  area: 'Bờ sông Hàn',
  opens: '00:00',
  closes: '24:00',
  address: 'Đường Nguyễn Văn Linh, Hải Châu',
  about: ['Đoạn giới thiệu thứ nhất.', 'Đoạn thứ hai.'],
};

/** Thêm, sửa, xoá địa điểm, chỉ admin */
@ApiTags('Quản trị')
@RequireRole('admin')
@Controller('admin')
export class AdminPlacesController {
  constructor(private readonly places: PlacesService) {}

  @Get('cities')
  @ApiOperation({ summary: 'Mọi điểm đến để chọn trong form, kể cả nơi chưa có địa điểm' })
  async listCities() {
    return { cities: await this.places.findAllCities() };
  }

  @Post('places')
  @ApiOperation({ summary: 'Thêm địa điểm, địa chỉ /dia-diem/... tự đặt theo tên' })
  @ZodBody(placeSchema, EXAMPLE)
  @ApiResponse({ status: 201, description: 'Đã thêm' })
  @ApiResponse({ status: 400, description: 'Có ô chưa đúng, hoặc trùng tên trong cùng điểm đến' })
  async create(@Body(new ZodPipe(placeSchema)) data: PlaceDto) {
    return { place: await this.places.create(data) };
  }

  @Put('places/:slug')
  @ApiOperation({ summary: 'Sửa địa điểm. Đổi tên thì địa chỉ vẫn giữ nguyên để link cũ không hỏng' })
  @ApiParam({ name: 'slug', example: 'cau-rong' })
  @ZodBody(placeSchema, EXAMPLE)
  @ApiResponse({ status: 200, description: 'Đã sửa' })
  @ApiResponse({ status: 400, description: 'Có ô chưa đúng, hoặc trùng tên trong cùng điểm đến' })
  @ApiResponse({ status: 404, description: 'Không có địa điểm này' })
  async update(@Param('slug', new ZodPipe(slugSchema)) slug: string, @Body(new ZodPipe(placeSchema)) data: PlaceDto) {
    const place = await this.places.update(slug, data);
    if (!place) throw new NotFoundException('Không có địa điểm này');
    return { place };
  }

  @Delete('places/:slug')
  @ApiOperation({ summary: 'Xoá hẳn địa điểm, không lấy lại được' })
  @ApiParam({ name: 'slug', example: 'cau-rong' })
  @ApiResponse({ status: 200, description: 'Đã xoá' })
  @ApiResponse({ status: 404, description: 'Không có địa điểm này' })
  async remove(@Param('slug', new ZodPipe(slugSchema)) slug: string) {
    if (!(await this.places.remove(slug))) throw new NotFoundException('Không có địa điểm này');
    return { deleted: true };
  }
}
