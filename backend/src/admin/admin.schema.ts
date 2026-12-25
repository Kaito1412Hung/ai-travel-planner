import { z } from 'zod';

/** Số lớn nhất cột INTEGER chứa được, lớn hơn thì database báo lỗi */
const MAX_ID = 2_147_483_647;

/** Mã trên địa chỉ là chữ ("12"), đổi sang số rồi kiểm tra */
export const idSchema = z.coerce.number().int().positive().max(MAX_ID);

export const roleSchema = z.object({
  role: z.enum(['user', 'admin'], 'Vai trò chỉ có user hoặc admin'),
});

export type RoleDto = z.infer<typeof roleSchema>;
