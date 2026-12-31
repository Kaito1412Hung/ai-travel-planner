import { Injectable } from '@nestjs/common';
import { fieldError } from '../common/field-error.js';
import { DatabaseService } from '../database/database.service.js';
import { PERMISSIONS, type Role } from './role.types.js';
import type { RoleDto } from './roles.schema.js';

const COLUMNS = 'code, name, note, permissions';

/** Admin luôn đủ quyền, sau này thêm quyền mới cũng tự có */
const withAll = (role: Role): Role => (role.code === 'admin' ? { ...role, permissions: [...PERMISSIONS] } : role);

/** Mọi câu SQL về bảng roles nằm ở đây */
@Injectable()
export class RolesService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query<Role>(`SELECT ${COLUMNS} FROM roles ORDER BY position`);
    return rows.map(withAll);
  }

  /** Ô nào không gửi thì giữ nguyên. Không có vai trò này thì trả null */
  async update(code: string, { name, note, permissions }: RoleDto) {
    if (code === 'admin' && permissions) throw fieldError('permissions', 'Quản trị viên luôn có đủ quyền');
    try {
      const { rows } = await this.db.query<Role>(
        `UPDATE roles SET name = coalesce($2, name), note = coalesce($3, note), permissions = coalesce($4, permissions)
         WHERE code = $1 RETURNING ${COLUMNS}`,
        [code, name ?? null, note ?? null, permissions ?? null],
      );
      return rows[0] ? withAll(rows[0]) : null;
    } catch (err) {
      if ((err as { constraint?: string }).constraint === 'roles_name_idx')
        throw fieldError('name', 'Đã có vai trò tên này');
      throw err;
    }
  }
}
