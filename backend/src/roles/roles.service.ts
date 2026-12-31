import { Injectable } from '@nestjs/common';
import { fieldError } from '../common/field-error.js';
import { DatabaseService } from '../database/database.service.js';
import { PERMISSION_ORDER, type Role } from './role.types.js';
import type { RoleDto } from './roles.schema.js';

/** Admin luôn đủ quyền, thêm quyền mới cũng tự có */
const COLUMNS = `code, name, note,
  CASE WHEN code = 'admin' THEN ARRAY(SELECT p.code::text FROM permissions p ORDER BY ${PERMISSION_ORDER})
       ELSE permissions END AS permissions`;

/** Mọi câu SQL về bảng roles nằm ở đây */
@Injectable()
export class RolesService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query<Role>(`SELECT ${COLUMNS} FROM roles ORDER BY position`);
    return rows;
  }

  /** Ô nào không gửi thì giữ nguyên. Không có vai trò này thì trả null */
  async update(code: string, { name, note, permissions }: RoleDto) {
    if (code === 'admin' && permissions) throw fieldError('permissions', 'Quản trị viên luôn có đủ quyền');
    try {
      const { rows } = await this.db.query<Role>(
        `UPDATE roles SET name = coalesce($2, name), note = coalesce($3, note), permissions = coalesce($4, permissions)
         WHERE code = $1 RETURNING ${COLUMNS}`,
        [code, name ?? null, note ?? null, permissions ? await this.checked(permissions) : null],
      );
      return rows[0] ?? null;
    } catch (err) {
      if ((err as { constraint?: string }).constraint === 'roles_name_idx')
        throw fieldError('name', 'Đã có vai trò tên này');
      throw err;
    }
  }

  /** Quyền nào cũng phải có trong danh mục Quyền. Xếp lại theo thứ tự của danh mục */
  private async checked(codes: string[]) {
    const { rows } = await this.db.query<{ code: string }>(
      `SELECT code FROM permissions WHERE code = ANY ($1) ORDER BY ${PERMISSION_ORDER}`,
      [codes],
    );
    if (rows.length < codes.length) throw fieldError('permissions', 'Có quyền không còn nữa, vui lòng tải lại trang');
    return rows.map(({ code }) => code);
  }
}
