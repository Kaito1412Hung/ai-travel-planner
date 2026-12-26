import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ZodPipe } from '../common/zod.pipe.js';
import { PLACE_TYPES } from './place.types.js';
import { type PlaceFilter, placeFilterSchema, slugSchema } from './places.schema.js';
import { PlacesService } from './places.service.js';

/** Xem địa điểm, ai cũng gọi được. Thêm, sửa, xoá thì chỉ admin */
@ApiTags('Địa điểm')
@Controller()
export class PlacesController {
  constructor(private readonly places: PlacesService) {}

  @Get('cities')
  @ApiOperation({ summary: 'Các điểm đến, kèm số địa điểm và ảnh đại diện' })
  async listCities() {
    return { cities: await this.places.findCities() };
  }

  @Get('places')
  @ApiOperation({ summary: 'Tìm và lọc địa điểm, không điền gì thì ra tất cả' })
  @ApiQuery({ name: 'city', required: false, example: 'da-nang' })
  @ApiQuery({ name: 'type', required: false, enum: PLACE_TYPES })
  @ApiQuery({ name: 'q', required: false, description: 'Có dấu hay không dấu đều được', example: 'cau' })
  @ApiResponse({ status: 400, description: 'Loại không có, hoặc từ tìm kiếm quá dài' })
  async search(@Query(new ZodPipe(placeFilterSchema)) filter: PlaceFilter) {
    return { places: await this.places.search(filter) };
  }

  @Get('places/:slug')
  @ApiOperation({ summary: 'Chi tiết một địa điểm' })
  @ApiParam({ name: 'slug', example: 'cau-rong' })
  @ApiResponse({ status: 404, description: 'Không có địa điểm này' })
  async show(@Param('slug', new ZodPipe(slugSchema)) slug: string) {
    const place = await this.places.findBySlug(slug);
    if (!place) throw new NotFoundException('Không có địa điểm này');
    return { place };
  }
}
