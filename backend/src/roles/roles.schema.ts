import { z } from 'zod';
import { cleanText } from '../common/clean-text.js';
import { codeSchema, permissionCodeSchema } from './permissions.schema.js';

export const roleCodeSchema = codeSchema('Vui lòng nhập mã vai trò');

const fields = z.object({
  name: z
    .string('Vui lòng nhập tên vai trò')
    .overwrite(cleanText)
    .min(1, 'Vui lòng nhập tên vai trò')
    .max(60, 'Tối đa 60 ký tự'),
  note: z.string('Mô tả chưa đúng').overwrite(cleanText).max(200, 'Tối đa 200 ký tự'),
});

const chosen = z
  .array(permissionCodeSchema, 'Quyền chưa đúng')
  .max(200, 'Quyền chưa đúng')
  .transform((codes) => [...new Set(codes)]); // bỏ trùng

/** Thêm vai trò: không gửi quyền thì chưa có quyền nào */
export const newRoleSchema = fields.extend({ code: roleCodeSchema, permissions: chosen.default([]) });

/** Sửa vai trò: gửi ô nào thì sửa ô đó. Mã vai trò không đổi được vì code dựa vào nó */
export const roleSchema = fields.extend({ permissions: chosen }).partial();

export type NewRoleDto = z.infer<typeof newRoleSchema>;
export type RoleDto = z.infer<typeof roleSchema>;
