import { z } from 'zod';

const email = z
  .string('Vui lòng nhập email')
  .trim()
  .toLowerCase()
  .max(255, 'Email quá dài')
  .pipe(z.email('Email chưa đúng'));

export const registerSchema = z.object({
  name: z.string('Vui lòng nhập tên').trim().min(2, 'Tên cần ít nhất 2 ký tự').max(100, 'Tên tối đa 100 ký tự'),
  email,
  password: z
    .string('Vui lòng nhập mật khẩu')
    .min(8, 'Mật khẩu cần ít nhất 8 ký tự')
    // bcrypt chỉ đọc 72 byte đầu, dài hơn thì phần sau bị bỏ qua mà không báo
    .refine((value) => Buffer.byteLength(value) <= 72, 'Mật khẩu quá dài'),
});

export const loginSchema = z.object({
  email,
  password: z.string('Vui lòng nhập mật khẩu').min(1, 'Vui lòng nhập mật khẩu'),
});

export type RegisterDto = z.infer<typeof registerSchema>;
export type LoginDto = z.infer<typeof loginSchema>;
