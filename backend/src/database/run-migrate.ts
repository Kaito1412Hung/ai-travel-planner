/** Lệnh: npm run db:migrate */
import { env } from '../config/env.js';
import { migrate } from './migrate.js';

const applied = await migrate(env.DATABASE_URL);
console.log(applied.length ? `✅ Đã chạy: ${applied.join(', ')}` : '✅ Database đã mới nhất, không có gì để chạy');
