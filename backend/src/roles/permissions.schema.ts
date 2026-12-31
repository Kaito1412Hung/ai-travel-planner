import { z } from 'zod';
import { cleanText } from '../common/clean-text.js';

/** Mã quyền: gõ hoa hay thường đều được, lưu chữ thường. Khoảng trắng và gạch ngang đổi thành gạch dưới */
export const permissionCodeSchema = z
  .string('Vui lòng nhập mã quyền')
  .overwrite((code) => cleanText(code).toLowerCase().replace(/[ -]+/g, '_'))
  .min(1, 'Vui lòng nhập mã quyền')
  .max(30, 'Tối đa 30 ký tự')
  .regex(/^[a-z][a-z0-9_]*$/, 'Chỉ dùng chữ không dấu, số, dấu gạch dưới và bắt đầu bằng chữ');

const fields = z.object({
  name: z
    .string('Vui lòng nhập tên quyền')
    .overwrite(cleanText)
    .min(1, 'Vui lòng nhập tên quyền')
    .max(60, 'Tối đa 60 ký tự'),
  note: z.string('Mô tả chưa đúng').overwrite(cleanText).max(200, 'Tối đa 200 ký tự'),
});

export const newPermissionSchema = fields.extend({ code: permissionCodeSchema });
/** Sửa: gửi ô nào thì sửa ô đó. Mã không đổi được vì vai trò và code dựa vào nó */
export const permissionSchema = fields.partial();

export type NewPermissionDto = z.infer<typeof newPermissionSchema>;
export type PermissionDto = z.infer<typeof permissionSchema>;
