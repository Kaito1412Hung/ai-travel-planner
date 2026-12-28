import { BadRequestException } from '@nestjs/common';

/** Báo lỗi ở đúng một ô, cùng dạng với ZodPipe */
export const fieldError = (field: string, message: string) =>
  new BadRequestException({ message: 'Dữ liệu chưa hợp lệ', errors: { [field]: message } });
