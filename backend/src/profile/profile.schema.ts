import { z } from 'zod';
import { registerSchema } from '../auth/auth.schema.js';

/** Ngày hôm nay ở Việt Nam, dạng 2026-12-25. Cùng dạng này thì so sánh chữ cũng là so sánh ngày */
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });

/** Ô chữ tự do, để trống được */
const text = (max: number, label: string) =>
  z.string(`${label} chưa đúng`).trim().max(max, `${label} tối đa ${max} ký tự`);

/** Mục Thông tin cá nhân. Chưa điền thì gửi chuỗi rỗng */
export const profileSchema = z.object({
  name: registerSchema.shape.name,
  gender: z.enum(['', 'male', 'female', 'other'], 'Giới tính chưa đúng'),
  // Để trống thì lưu NULL
  birthday: z
    .union([z.literal(''), z.iso.date('Ngày sinh chưa đúng')], 'Ngày sinh chưa đúng')
    .refine((value) => value === '' || (value >= '1900-01-01' && value <= today()), 'Ngày sinh chưa đúng')
    .transform((value) => value || null),
  city: text(60, 'Nơi đang sống'),
  bio: text(300, 'Giới thiệu'),
  // "+84 912.345.678" → "0912345678" cho mọi số cùng một dạng
  phone: z
    .string('Số điện thoại chưa đúng')
    .transform((value) => value.replace(/[\s.-]/g, '').replace(/^\+84/, '0'))
    .refine((value) => value === '' || /^0\d{9}$/.test(value), 'Số điện thoại gồm 10 số, ví dụ 0912345678'),
});

const INTERESTS = ['bien', 'nui-rung', 'di-tich', 'pho-cho', 'am-thuc', 'chup-anh', 'nghi-duong', 'mao-hiem'] as const;

/** Mục Sở thích du lịch */
export const preferencesSchema = z.object({
  interests: z
    .array(z.enum(INTERESTS, 'Sở thích chưa đúng'), 'Sở thích chưa đúng')
    .max(INTERESTS.length, 'Sở thích chưa đúng')
    .transform((values) => [...new Set(values)]),
  pace: z.enum(['', 'slow', 'normal', 'fast'], 'Nhịp độ chưa đúng'),
  budget: z.enum(['', 'low', 'normal', 'high'], 'Mức chi tiêu chưa đúng'),
  diet: text(200, 'Lưu ý ăn uống'),
});

/**
 * Ảnh đại diện: trình duyệt đã thu nhỏ còn 256px và đổi sang JPEG, gửi lên dạng base64 (ảnh viết thành chữ).
 * Mọi file JPEG đều bắt đầu bằng 3 byte FF D8 FF, không có là file khác đội lốt.
 */
export const avatarSchema = z.object({
  image: z
    .base64('Ảnh chưa đúng')
    .max(90_000, 'Ảnh quá lớn')
    .transform((value) => Buffer.from(value, 'base64'))
    .refine((image) => image.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])), 'Ảnh chưa đúng'),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string('Vui lòng nhập mật khẩu hiện tại').min(1, 'Vui lòng nhập mật khẩu hiện tại'),
    newPassword: registerSchema.shape.password,
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    path: ['newPassword'],
    message: 'Mật khẩu mới phải khác mật khẩu cũ',
  });

export type ProfileDto = z.infer<typeof profileSchema>;
export type PreferencesDto = z.infer<typeof preferencesSchema>;
export type AvatarDto = z.infer<typeof avatarSchema>;
export type ChangePasswordDto = z.infer<typeof changePasswordSchema>;
