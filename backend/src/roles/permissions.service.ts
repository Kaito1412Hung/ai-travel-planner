import { BadRequestException, Injectable } from '@nestjs/common';
import { fieldError } from '../common/field-error.js';
import { DatabaseService } from '../database/database.service.js';
import type { NewPermissionDto, PermissionDto } from './permissions.schema.js';
import { type Permission, PERMISSION_ORDER } from './role.types.js';

const COLUMNS = 'code, name, note, group_name AS "group", builtin';

/** Tên nhóm đã có thì dùng đúng chữ của nhóm đó: gõ "địa điểm" vẫn vào "Địa điểm", không thành hai nhóm */
const sameGroup = (param: string) => `coalesce(
  (SELECT p.group_name FROM permissions p WHERE lower(p.group_name) = lower(${param}) ORDER BY ${PERMISSION_ORDER} LIMIT 1),
  ${param})`;

/** Trùng tên hoặc trùng mã thì báo đúng ô đó, lỗi khác giữ nguyên */
function explain(err: unknown) {
  const { constraint } = err as { constraint?: string };
  if (constraint === 'permissions_name_idx') return fieldError('name', 'Đã có quyền tên này');
  if (constraint === 'permissions_pkey') return fieldError('code', 'Đã có quyền dùng mã này');
  return err;
}

/** Mọi câu SQL về bảng permissions nằm ở đây */
@Injectable()
export class PermissionsService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query<Permission>(`SELECT ${COLUMNS} FROM permissions ORDER BY ${PERMISSION_ORDER}`);
    return rows;
  }

  async create({ code, name, note, group }: NewPermissionDto) {
    try {
      const { rows } = await this.db.query<Permission>(
        `INSERT INTO permissions (code, name, note, group_name) VALUES ($1, $2, $3, ${sameGroup('$4::text')}) RETURNING ${COLUMNS}`,
        [code, name, note, group],
      );
      return rows[0]!;
    } catch (err) {
      throw explain(err);
    }
  }

  /** Ô nào không gửi thì giữ nguyên. Không có quyền này thì trả null */
  async update(code: string, { name, note, group }: PermissionDto) {
    try {
      const { rows } = await this.db.query<Permission>(
        `UPDATE permissions SET name = coalesce($2, name), note = coalesce($3, note),
           group_name = coalesce(${sameGroup('$4::text')}, group_name)
         WHERE code = $1 RETURNING ${COLUMNS}`,
        [code, name ?? null, note ?? null, group ?? null],
      );
      return rows[0] ?? null;
    } catch (err) {
      throw explain(err);
    }
  }

  /** Xoá quyền và gỡ nó khỏi mọi vai trò, trong cùng một câu lệnh. Không có quyền này thì trả false */
  async remove(code: string) {
    const { rows } = await this.db.query<{ builtin: boolean }>('SELECT builtin FROM permissions WHERE code = $1', [
      code,
    ]);
    if (!rows[0]) return false;
    if (rows[0].builtin) throw new BadRequestException('Quyền có sẵn của web, không xoá được');
    await this.db.query(
      `WITH gone AS (DELETE FROM permissions WHERE code = $1 AND NOT builtin RETURNING code::text)
       UPDATE roles SET permissions = array_remove(permissions, gone.code)
       FROM gone WHERE gone.code = ANY (permissions)`,
      [code],
    );
    return true;
  }
}
