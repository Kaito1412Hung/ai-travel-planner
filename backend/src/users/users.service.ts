import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import type { User, UserWithSecrets } from './user.types.js';

const PUBLIC_COLUMNS = `id, name, email, avatar_url AS "avatarUrl", role, created_at AS "createdAt"`;
const COLUMNS = `${PUBLIC_COLUMNS}, password_hash AS "passwordHash", token_version AS "tokenVersion"`;

/** Mọi câu SQL về bảng users nằm ở đây */
@Injectable()
export class UsersService {
  constructor(private readonly db: DatabaseService) {}

  async findByEmail(email: string) {
    const { rows } = await this.db.query<UserWithSecrets>(`SELECT ${COLUMNS} FROM users WHERE email = $1`, [email]);
    return rows[0] ?? null;
  }

  async findById(id: number) {
    const { rows } = await this.db.query<UserWithSecrets>(`SELECT ${COLUMNS} FROM users WHERE id = $1`, [id]);
    return rows[0] ?? null;
  }

  async findLatest(limit: number) {
    const { rows } = await this.db.query<User>(`SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY id DESC LIMIT $1`, [
      limit,
    ]);
    return rows;
  }

  async increaseTokenVersion(id: number) {
    await this.db.query('UPDATE users SET token_version = token_version + 1 WHERE id = $1', [id]);
  }

  /** Trả null nếu email đã có. Để database quyết định nên 2 người đăng ký cùng lúc vẫn không bị trùng */
  async create(data: { name: string; email: string; passwordHash: string }) {
    const { rows } = await this.db.query<UserWithSecrets>(
      `INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)
       ON CONFLICT (email) DO NOTHING RETURNING ${COLUMNS}`,
      [data.name, data.email, data.passwordHash],
    );
    return rows[0] ?? null;
  }
}
