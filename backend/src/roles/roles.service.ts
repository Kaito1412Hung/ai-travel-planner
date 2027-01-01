import { BadRequestException, Injectable } from '@nestjs/common';
import { fieldError } from '../common/field-error.js';
import { DatabaseService } from '../database/database.service.js';
import { PERMISSION_ORDER, type Role } from './role.types.js';
import type { NewRoleDto, RoleDto } from './roles.schema.js';

/** Admin luôn đủ quyền, thêm quyền mới cũng tự có */
const COLUMNS = `code, name, note, builtin,
  (SELECT count(*)::int FROM users WHERE users.role = roles.code) AS "userCount",
  CASE WHEN code = 'admin' THEN ARRAY(SELECT p.code::text FROM permissions p ORDER BY ${PERMISSION_ORDER})
       ELSE permissions END AS permissions`;

/** Trùng tên, trùng mã thì báo đúng ô đó, lỗi khác giữ nguyên */
function explain(err: unknown) {
  const { constraint } = err as { constraint?: string };
  if (constraint === 'roles_name_idx') return fieldError('name', 'Đã có vai trò tên này');
  if (constraint === 'roles_pkey') return fieldError('code', 'Đã có vai trò dùng mã này');
  if (constraint === 'users_role_fkey') {
    return new BadRequestException('Vai trò này đang có người giữ, đổi họ sang vai trò khác rồi mới xoá được');
  }
  return err;
}

/** Mọi câu SQL về bảng roles nằm ở đây */
@Injectable()
export class RolesService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query<Role>(`SELECT ${COLUMNS} FROM roles ORDER BY position`);
    return rows;
  }

  /** Vai trò mới nằm cuối bảng */
  async create({ code, name, note, permissions }: NewRoleDto) {
    try {
      const { rows } = await this.db.query<Role>(
        `INSERT INTO roles (code, name, note, permissions, position)
         VALUES ($1, $2, $3, $4, (SELECT max(position) + 1 FROM roles)) RETURNING ${COLUMNS}`,
        [code, name, note, await this.checked(permissions)],
      );
      return rows[0]!;
    } catch (err) {
      throw explain(err);
    }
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
      throw explain(err);
    }
  }

  /** Xoá vai trò tự thêm. Không có vai trò này thì trả false */
  async remove(code: string) {
    try {
      const { rowCount } = await this.db.query('DELETE FROM roles WHERE code = $1 AND NOT builtin', [code]);
      if (rowCount) return true;
    } catch (err) {
      throw explain(err); // còn người giữ thì database không cho xoá
    }
    const { rows } = await this.db.query('SELECT 1 FROM roles WHERE code = $1', [code]);
    if (rows[0]) throw new BadRequestException('Vai trò có sẵn của web, không xoá được');
    return false;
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
