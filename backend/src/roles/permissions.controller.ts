import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RequireRole } from '../auth/require-role.decorator.js';
import { ZodBody } from '../common/api-body.js';
import { ZodPipe } from '../common/zod.pipe.js';
import {
  type NewPermissionDto,
  newPermissionSchema,
  permissionCodeSchema,
  type PermissionDto,
  permissionSchema,
} from './permissions.schema.js';
import { PermissionsService } from './permissions.service.js';

const EXAMPLE = { name: 'Quản lý bài viết', group: 'Bài viết', note: 'Thêm, sửa, xoá bài viết' };

/** Danh mục Quyền, chỉ admin */
@ApiTags('Quản trị')
@RequireRole('admin')
@Controller('admin/permissions')
export class PermissionsController {
  constructor(private readonly permissions: PermissionsService) {}

  @Get()
  @ApiOperation({ summary: 'Các quyền gán được cho vai trò' })
  async list() {
    return { permissions: await this.permissions.findAll() };
  }

  @Post()
  @ApiOperation({ summary: 'Thêm quyền' })
  @ZodBody(newPermissionSchema, { code: 'posts', ...EXAMPLE })
  @ApiResponse({ status: 201, description: 'Đã thêm' })
  @ApiResponse({ status: 400, description: 'Có ô chưa đúng, trùng tên hoặc trùng mã' })
  async create(@Body(new ZodPipe(newPermissionSchema)) data: NewPermissionDto) {
    return { permission: await this.permissions.create(data) };
  }

  @Patch(':code')
  @ApiOperation({ summary: 'Sửa tên, nhóm hoặc mô tả. Gửi ô nào thì sửa ô đó, mã không đổi được' })
  @ApiParam({ name: 'code', example: 'posts' })
  @ZodBody(permissionSchema, EXAMPLE)
  @ApiResponse({ status: 200, description: 'Đã sửa' })
  @ApiResponse({ status: 400, description: 'Có ô chưa đúng hoặc trùng tên' })
  @ApiResponse({ status: 404, description: 'Không có quyền này' })
  async update(
    @Param('code', new ZodPipe(permissionCodeSchema)) code: string,
    @Body(new ZodPipe(permissionSchema)) data: PermissionDto,
  ) {
    const permission = await this.permissions.update(code, data);
    if (!permission) throw new NotFoundException('Không có quyền này');
    return { permission };
  }

  @Delete(':code')
  @ApiOperation({ summary: 'Xoá quyền và gỡ khỏi mọi vai trò. Quyền có sẵn của web thì không xoá được' })
  @ApiParam({ name: 'code', example: 'posts' })
  @ApiResponse({ status: 200, description: 'Đã xoá' })
  @ApiResponse({ status: 400, description: 'Quyền có sẵn của web' })
  @ApiResponse({ status: 404, description: 'Không có quyền này' })
  async remove(@Param('code', new ZodPipe(permissionCodeSchema)) code: string) {
    if (!(await this.permissions.remove(code))) throw new NotFoundException('Không có quyền này');
    return { deleted: true };
  }
}
