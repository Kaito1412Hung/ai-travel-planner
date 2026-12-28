import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodBody } from '../common/api-body.js';
import { ZodPipe } from '../common/zod.pipe.js';
import type { User } from '../users/user.types.js';
import { type TripDto, tripSchema } from './trips.schema.js';
import { TripsService } from './trips.service.js';

/** Chuyến đi của chính mình. Chủ chuyến lấy từ vé đăng nhập, không nhận từ ngoài vào */
@ApiTags('Chuyến đi')
@ApiCookieAuth()
@ApiResponse({ status: 401, description: 'Chưa đăng nhập' })
@UseGuards(AuthGuard)
@Controller('trips')
export class TripsController {
  constructor(private readonly trips: TripsService) {}

  @Get()
  @ApiOperation({ summary: 'Các chuyến đi của tôi, đi trước đứng trước' })
  async list(@CurrentUser() me: User) {
    return { trips: await this.trips.findByUser(me.id) };
  }

  @Post()
  @ApiOperation({ summary: 'Tạo chuyến đi. Bỏ trống tên thì tự đặt theo điểm đến' })
  @ZodBody(tripSchema, {
    name: 'Đà Nẵng cùng nhóm bạn',
    city: 'da-nang',
    startDate: '2027-01-10',
    endDate: '2027-01-13',
    people: 5,
    note: 'Nhớ đặt phòng gần biển',
  })
  @ApiResponse({ status: 201, description: 'Đã tạo' })
  @ApiResponse({ status: 400, description: 'Có ô chưa đúng' })
  async create(@Body(new ZodPipe(tripSchema)) data: TripDto, @CurrentUser() me: User) {
    return { trip: await this.trips.create(me.id, data) };
  }
}
