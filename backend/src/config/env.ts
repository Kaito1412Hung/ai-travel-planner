import 'dotenv/config';
import { z } from 'zod';
import { registerSchema } from '../auth/auth.schema.js';

/** Database trong docker-compose.yml: chỉ dùng trên máy mình, web thật bắt buộc khai báo DATABASE_URL */
const DEV_DATABASE_URL = 'postgresql://travel:travel_dev@localhost:5433/travel_planner';
/** Khoá ký vé đăng nhập trên máy mình. Web thật mà dùng khoá này thì ai cũng tự làm vé giả được */
const DEV_JWT_SECRET = 'khoa-chi-dung-tren-may-dev';

/** Biến để trống trong .env (VD ADMIN_EMAIL=) thì coi như không khai báo */
const emptyToUndefined = (value: unknown) => (value === '' ? undefined : value);

/**
 * Đọc và kiểm tra biến môi trường một lần lúc khởi động.
 * Thiếu hoặc sai → báo rõ biến nào rồi dừng, thay vì chạy được nửa chừng mới lỗi.
 */
const schema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().default(4001),
    DATABASE_URL: z.string().trim().optional(),
    JWT_SECRET: z.string().trim().optional(),
    // Tài khoản admin đầu tiên, cùng luật với form đăng ký
    ADMIN_EMAIL: z.preprocess(emptyToUndefined, registerSchema.shape.email.optional()),
    ADMIN_PASSWORD: z.preprocess(emptyToUndefined, registerSchema.shape.password.optional()),
  })
  .transform((raw, ctx) => {
    if (Boolean(raw.ADMIN_EMAIL) !== Boolean(raw.ADMIN_PASSWORD)) {
      ctx.addIssue({ code: 'custom', path: ['ADMIN_EMAIL'], message: 'Phải điền cả ADMIN_EMAIL và ADMIN_PASSWORD' });
    }
    if (raw.NODE_ENV === 'production') {
      if (!raw.DATABASE_URL) {
        ctx.addIssue({ code: 'custom', path: ['DATABASE_URL'], message: 'Web thật phải khai báo DATABASE_URL' });
      }
      if (!raw.JWT_SECRET || raw.JWT_SECRET.length < 32) {
        ctx.addIssue({ code: 'custom', path: ['JWT_SECRET'], message: 'Web thật phải có JWT_SECRET từ 32 ký tự' });
      }
    }
    return {
      ...raw,
      DATABASE_URL: raw.DATABASE_URL || DEV_DATABASE_URL,
      JWT_SECRET: raw.JWT_SECRET || DEV_JWT_SECRET,
    };
  });

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Biến môi trường chưa đúng:\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;
export const isProduction = env.NODE_ENV === 'production';
