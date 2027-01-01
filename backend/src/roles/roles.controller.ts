import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RequireRole } from '../auth/require-role.decorator.js';
import { ZodBody } from '../common/api-body.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { type NewRoleDto, newRoleSchema, type RoleDto, roleCodeSchema, roleSchema } from './roles.schema.js';
import { RolesService } from './roles.service.js';

/** Danh mục Vai trò, chỉ admin */
@ApiTags('Quản trị')
@RequireRole('admin')
@Controller('admin/roles')
export class RolesController {
  constructor(private readonly roles: RolesService) {}

  @Get()
  @ApiOperation({ summary: 'Các vai trò và quyền được gán' })
  async list() {
    return { roles: await this.roles.findAll() };
  }

  @Post()
  @ApiOperation({ summary: 'Thêm vai trò, gán quyền luôn được' })
  @ZodBody(newRoleSchema, {
    code: 'cong_tac_vien',
    name: 'Cộng tác viên',
    note: 'Viết bài giới thiệu địa điểm',
    permissions: ['places_view', 'places_edit'],
  })
  @ApiResponse({ status: 201, description: 'Đã thêm' })
  @ApiResponse({ status: 400, description: 'Có ô chưa đúng, trùng tên hoặc trùng mã' })
  async create(@Body(new ZodPipe(newRoleSchema)) data: NewRoleDto) {
    return { role: await this.roles.create(data) };
  }

  @Patch(':code')
  @ApiOperation({ summary: 'Sửa tên, mô tả hoặc quyền của một vai trò. Gửi ô nào thì sửa ô đó' })
  @ApiParam({ name: 'code', example: 'staff' })
  @ZodBody(roleSchema, {
    name: 'Nhân viên',
    note: 'Chăm nội dung và duyệt yêu cầu của khách',
    permissions: ['places_view', 'places_edit', 'approvals'],
  })
  @ApiResponse({ status: 200, description: 'Đã sửa' })
  @ApiResponse({ status: 400, description: 'Trùng tên, quyền không có, hoặc sửa quyền của admin' })
  @ApiResponse({ status: 404, description: 'Không có vai trò này' })
  async update(@Param('code', new ZodPipe(roleCodeSchema)) code: string, @Body(new ZodPipe(roleSchema)) data: RoleDto) {
    const role = await this.roles.update(code, data);
    if (!role) throw new NotFoundException('Không có vai trò này');
    return { role };
  }

  @Delete(':code')
  @ApiOperation({ summary: 'Xoá vai trò tự thêm. Vai trò có sẵn của web thì không xoá được' })
  @ApiParam({ name: 'code', example: 'cong_tac_vien' })
  @ApiResponse({ status: 200, description: 'Đã xoá' })
  @ApiResponse({ status: 400, description: 'Vai trò có sẵn của web, hoặc đang có người giữ' })
  @ApiResponse({ status: 404, description: 'Không có vai trò này' })
  async remove(@Param('code', new ZodPipe(roleCodeSchema)) code: string) {
    if (!(await this.roles.remove(code))) throw new NotFoundException('Không có vai trò này');
    return { deleted: true };
  }
}
