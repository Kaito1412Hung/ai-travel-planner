import { Client } from 'pg';
import { env } from '../src/config/env.js';
import { migrate } from '../src/database/migrate.js';

describe('Bảng users', () => {
  const db = new Client({ connectionString: env.DATABASE_URL });
  const insert = (email: string, role = 'user') =>
    db.query('INSERT INTO users (name, email, role) VALUES ($1, $2, $3) RETURNING *', ['Thử', email, role]);

  beforeAll(() => db.connect());
  afterEach(() => db.query('DELETE FROM users'));
  afterAll(() => db.end());

  test('thêm tài khoản → có giá trị mặc định đúng', async () => {
    const { rows } = await insert('a@test.local');
    expect(rows[0]).toMatchObject({ role: 'user', token_version: 0, password_hash: null, avatar_url: '' });
  });

  test('email trùng → bị chặn', async () => {
    await insert('a@test.local');
    await expect(insert('a@test.local')).rejects.toThrow(/users_email_key/);
  });

  test('email có chữ hoa → bị chặn (tránh A@x và a@x thành 2 tài khoản)', async () => {
    await expect(insert('A@test.local')).rejects.toThrow(/users_email_check/);
  });

  test('vai trò lạ → bị chặn', async () => {
    await expect(insert('a@test.local', 'sep')).rejects.toThrow(/users_role_check/);
  });

  test('chạy migration lần nữa → không làm gì, dữ liệu còn nguyên', async () => {
    await insert('a@test.local');
    expect(await migrate(env.DATABASE_URL)).toEqual([]);
    const { rows } = await db.query('SELECT count(*)::int AS n FROM users');
    expect(rows[0].n).toBe(1);
  });
});
