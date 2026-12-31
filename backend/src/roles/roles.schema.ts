import { z } from 'zod';
import { cleanText } from '../common/clean-text.js';
import { PERMISSIONS } from './role.types.js';

export const roleCodeSchema = z
  .string()
  .max(20)
  .regex(/^[a-z]+$/, 'Mã vai trò không đúng dạng');

/** Sửa vai trò: gửi ô nào thì sửa ô đó. Mã vai trò không đổi được vì code dựa vào nó */
export const roleSchema = z
  .object({
    name: z
      .string('Vui lòng nhập tên vai trò')
      .overwrite(cleanText)
      .min(1, 'Vui lòng nhập tên vai trò')
      .max(60, 'Tối đa 60 ký tự'),
    note: z.string('Mô tả chưa đúng').overwrite(cleanText).max(200, 'Tối đa 200 ký tự'),
    permissions: z
      .array(z.enum(PERMISSIONS, 'Quyền này không có'), 'Quyền chưa đúng')
      .max(PERMISSIONS.length, 'Quyền chưa đúng')
      // Bỏ trùng và xếp theo một thứ tự cố định
      .transform((chosen) => PERMISSIONS.filter((permission) => chosen.includes(permission))),
  })
  .partial();

export type RoleDto = z.infer<typeof roleSchema>;
