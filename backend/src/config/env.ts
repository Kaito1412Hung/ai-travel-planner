import 'dotenv/config';
import { z } from 'zod';

/**
 * Đọc và kiểm tra biến môi trường một lần lúc khởi động.
 * Thiếu hoặc sai → báo rõ biến nào rồi dừng, thay vì chạy được nửa chừng mới lỗi.
 */
const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4001),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Biến môi trường chưa đúng:\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;
