import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Client } from 'pg';

const MIGRATIONS_DIR = join(import.meta.dirname, 'migrations');

/**
 * Chạy các file SQL trong migrations/ theo thứ tự tên, mỗi file đúng 1 lần.
 * File đã chạy được ghi vào bảng schema_migrations nên chạy lại bao nhiêu lần cũng an toàn.
 * Muốn đổi bảng: thêm file mới (002_..., 003_...), KHÔNG sửa file đã chạy.
 */
export async function migrate(databaseUrl: string) {
  const db = new Client({ connectionString: databaseUrl });
  await db.connect();
  const applied: string[] = [];
  try {
    // Khoá lại, phòng khi 2 server cùng khởi động và cùng chạy migration
    await db.query(`SELECT pg_advisory_lock(hashtext('schema_migrations'))`);
    await db.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      name       VARCHAR(255) PRIMARY KEY,
      applied_at TIMESTAMPTZ  NOT NULL DEFAULT now()
    )`);
    const { rows } = await db.query<{ name: string }>('SELECT name FROM schema_migrations');
    const done = new Set(rows.map((row) => row.name));

    const files = (await readdir(MIGRATIONS_DIR)).filter((file) => file.endsWith('.sql')).sort();
    for (const file of files) {
      if (done.has(file)) continue;
      const sql = await readFile(join(MIGRATIONS_DIR, file), 'utf8');
      // Một file là một giao dịch: lỗi giữa chừng thì huỷ hết, không để bảng dở dang
      await db.query('BEGIN');
      try {
        await db.query(sql);
        await db.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
        await db.query('COMMIT');
      } catch (err) {
        await db.query('ROLLBACK');
        throw new Error(`Lỗi ở file ${file}: ${(err as Error).message}`, { cause: err });
      }
      applied.push(file);
    }
  } finally {
    await db.end(); // đóng kết nối thì khoá cũng tự nhả
  }
  return applied;
}
