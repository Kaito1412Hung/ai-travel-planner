import 'dotenv/config';
import { z } from 'zod';

/** Database trong docker-compose.yml: chỉ dùng trên máy mình, web thật bắt buộc khai báo DATABASE_URL */
const DEV_DATABASE_URL = 'postgresql://travel:travel_dev@localhost:5433/travel_planner';

/**
 * Đọc và kiểm tra biến môi trường một lần lúc khởi động.
 * Thiếu hoặc sai → báo rõ biến nào rồi dừng, thay vì chạy được nửa chừng mới lỗi.
 */
const schema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().default(4001),
    DATABASE_URL: z.string().trim().optional(),
  })
  .transform((raw, ctx) => {
    if (raw.NODE_ENV === 'production' && !raw.DATABASE_URL) {
      ctx.addIssue({ code: 'custom', path: ['DATABASE_URL'], message: 'Web thật phải khai báo DATABASE_URL' });
      return z.NEVER;
    }
    return { ...raw, DATABASE_URL: raw.DATABASE_URL || DEV_DATABASE_URL };
  });

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Biến môi trường chưa đúng:\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;
