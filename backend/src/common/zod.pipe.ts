import { BadRequestException, type PipeTransform } from '@nestjs/common';
import type { ZodType } from 'zod';

/**
 * Pipe kiểm tra dữ liệu gửi lên. Đúng → trả dữ liệu đã làm sạch cho controller.
 * Sai → 400 kèm lỗi từng ô: { message, errors: { email: "..." } }
 */
export class ZodPipe<T> implements PipeTransform<unknown, T> {
  constructor(private readonly schema: ZodType<T>) {}

  transform(value: unknown): T {
    // Không gửi gì (undefined) thì coi như {} để báo lỗi từng ô thay vì lỗi chung chung
    const result = this.schema.safeParse(value ?? {});
    if (result.success) return result.data;

    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const field = issue.path.join('.');
      errors[field] ??= issue.message; // mỗi ô chỉ báo lỗi đầu tiên
    }
    throw new BadRequestException({ message: 'Dữ liệu chưa hợp lệ', errors });
  }
}
