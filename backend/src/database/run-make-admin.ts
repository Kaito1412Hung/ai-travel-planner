/** Lệnh: npm run make-admin -- email@cua-ban.com  (tài khoản phải đăng ký trước) */
import { Client } from 'pg';
import { env } from '../config/env.js';

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error('❌ Thiếu email. Ví dụ: npm run make-admin -- a@example.com');
  process.exit(1);
}

const db = new Client({ connectionString: env.DATABASE_URL });
await db.connect();
try {
  const { rowCount } = await db.query(`UPDATE users SET role = 'admin' WHERE email = $1`, [email]);
  if (rowCount) {
    console.log(`✅ ${email} đã là admin`);
  } else {
    console.error(`❌ Chưa có tài khoản ${email}, hãy đăng ký trước`);
    process.exitCode = 1;
  }
} finally {
  await db.end();
}
