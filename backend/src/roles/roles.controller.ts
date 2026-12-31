import { Body, Controller, Get, NotFoundException, Param, Patch } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RequireRole } from '../auth/require-role.decorator.js';
import { ZodBody } from '../common/api-body.js';
import { ZodPipe } from '../common/zod.pipe.js';
import { type RoleDto, roleCodeSchema, roleSchema } from './roles.schema.js';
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
}
