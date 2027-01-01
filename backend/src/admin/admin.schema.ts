import { z } from 'zod';
import { registerSchema } from '../auth/auth.schema.js';
import { roleCodeSchema } from '../roles/roles.schema.js';

/** Số lớn nhất cột INTEGER chứa được, lớn hơn thì database báo lỗi */
const MAX_ID = 2_147_483_647;

/** Mã trên địa chỉ là chữ ("12"), đổi sang số rồi kiểm tra */
export const idSchema = z.coerce.number().int().positive().max(MAX_ID);

/** Admin thêm tài khoản: cùng luật với form đăng ký, không chọn vai trò thì là khách hàng */
export const newAccountSchema = registerSchema.extend({ role: roleCodeSchema.default('user') });

/** Admin sửa tài khoản: gửi ô nào thì sửa ô đó. Tên, email, mật khẩu cùng luật với form đăng ký */
export const accountSchema = z
  .object({
    ...registerSchema.shape,
    role: roleCodeSchema, // có trong bảng roles không thì database kiểm tra
    locked: z.boolean('Chỉ nhận true hoặc false'),
  })
  .partial();

export type NewAccountDto = z.infer<typeof newAccountSchema>;
export type AccountDto = z.infer<typeof accountSchema>;
