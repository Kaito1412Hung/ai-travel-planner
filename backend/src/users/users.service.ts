import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import type { Account, User, UserWithSecrets } from './user.types.js';

const ACCOUNT_COLUMNS = `id, name, email, avatar_url AS "avatarUrl", role, created_at AS "createdAt"`;
// Lấy ngày sinh ra dạng chữ: để kiểu Date thì lệch múi giờ có thể thành hôm trước
const USER_COLUMNS = `${ACCOUNT_COLUMNS}, phone, to_char(birthday, 'YYYY-MM-DD') AS birthday,
  gender, city, bio, interests, pace, budget, diet`;
const COLUMNS = `${USER_COLUMNS}, password_hash AS "passwordHash", token_version AS "tokenVersion"`;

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
    const { rows } = await this.db.query<Account>(`SELECT ${ACCOUNT_COLUMNS} FROM users ORDER BY id DESC LIMIT $1`, [
      limit,
    ]);
    return rows;
  }

  /** Trả null nếu không có tài khoản này */
  async setRole(id: number, role: User['role']) {
    const { rows } = await this.db.query<Account>(
      `UPDATE users SET role = $2 WHERE id = $1 RETURNING ${ACCOUNT_COLUMNS}`,
      [id, role],
    );
    return rows[0] ?? null;
  }

  async updateProfile(id: number, data: Pick<User, 'name' | 'gender' | 'birthday' | 'city' | 'bio' | 'phone'>) {
    const { rows } = await this.db.query<User>(
      `UPDATE users SET name = $2, gender = $3, birthday = $4, city = $5, bio = $6, phone = $7
       WHERE id = $1 RETURNING ${USER_COLUMNS}`,
      [id, data.name, data.gender, data.birthday, data.city, data.bio, data.phone],
    );
    return rows[0] ?? null;
  }

  async updatePreferences(id: number, data: Pick<User, 'interests' | 'pace' | 'budget' | 'diet'>) {
    const { rows } = await this.db.query<User>(
      `UPDATE users SET interests = $2, pace = $3, budget = $4, diet = $5 WHERE id = $1 RETURNING ${USER_COLUMNS}`,
      [id, data.interests, data.pace, data.budget, data.diet],
    );
    return rows[0] ?? null;
  }

  async findAvatar(id: number) {
    const { rows } = await this.db.query<{ image: Buffer }>('SELECT image FROM user_avatars WHERE user_id = $1', [id]);
    return rows[0]?.image ?? null;
  }

  /** Lưu ảnh và địa chỉ ảnh trong cùng một câu lệnh, không có lúc nào chỉ xong một nửa */
  async setAvatar(id: number, image: Buffer) {
    const { rows } = await this.db.query<User>(
      `WITH saved AS (
         INSERT INTO user_avatars (user_id, image) VALUES ($1, $2)
         ON CONFLICT (user_id) DO UPDATE SET image = EXCLUDED.image
       )
       UPDATE users SET avatar_url = $3 WHERE id = $1 RETURNING ${USER_COLUMNS}`,
      [id, image, `/api/avatars/${id}?v=${Date.now()}`],
    );
    return rows[0] ?? null;
  }

  async removeAvatar(id: number) {
    const { rows } = await this.db.query<User>(
      `WITH removed AS (DELETE FROM user_avatars WHERE user_id = $1)
       UPDATE users SET avatar_url = '' WHERE id = $1 RETURNING ${USER_COLUMNS}`,
      [id],
    );
    return rows[0] ?? null;
  }

  /** Đổi mật khẩu và huỷ mọi vé cũ trong cùng một câu lệnh, không có lúc nào chỉ xong một nửa */
  async changePassword(id: number, passwordHash: string) {
    const { rows } = await this.db.query<UserWithSecrets>(
      `UPDATE users SET password_hash = $2, token_version = token_version + 1 WHERE id = $1 RETURNING ${COLUMNS}`,
      [id, passwordHash],
    );
    return rows[0] ?? null;
  }

  async increaseTokenVersion(id: number) {
    await this.db.query('UPDATE users SET token_version = token_version + 1 WHERE id = $1', [id]);
  }

  /** Trả null nếu email đã có. Để database quyết định nên 2 người đăng ký cùng lúc vẫn không bị trùng */
  async create(data: { name: string; email: string; passwordHash: string; role?: User['role'] }) {
    const { rows } = await this.db.query<UserWithSecrets>(
      `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO NOTHING RETURNING ${COLUMNS}`,
      [data.name, data.email, data.passwordHash, data.role ?? 'user'],
    );
    return rows[0] ?? null;
  }
}
