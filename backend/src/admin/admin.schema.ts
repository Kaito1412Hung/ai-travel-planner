import { z } from 'zod';
import { registerSchema } from '../auth/auth.schema.js';

/** Số lớn nhất cột INTEGER chứa được, lớn hơn thì database báo lỗi */
const MAX_ID = 2_147_483_647;

/** Mã trên địa chỉ là chữ ("12"), đổi sang số rồi kiểm tra */
export const idSchema = z.coerce.number().int().positive().max(MAX_ID);

/** Admin sửa tài khoản: gửi ô nào thì sửa ô đó. Tên, email, mật khẩu cùng luật với form đăng ký */
export const accountSchema = z
  .object({
    ...registerSchema.shape,
    role: z.enum(['user', 'admin'], 'Vai trò chỉ có user hoặc admin'),
    locked: z.boolean('Chỉ nhận true hoặc false'),
  })
  .partial();

export type AccountDto = z.infer<typeof accountSchema>;
