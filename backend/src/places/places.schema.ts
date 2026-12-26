import { z } from 'zod';
import { PLACE_TYPES } from './place.types.js';

/** Tên không dấu trên địa chỉ: cau-rong */
export const slugSchema = z
  .string()
  .max(120)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Địa chỉ không đúng dạng');

/** Bộ lọc trên địa chỉ: ?city=da-nang&type=bien&q=cau. Bỏ trống ô nào thì không lọc theo ô đó */
export const placeFilterSchema = z.object({
  city: slugSchema.or(z.literal('')).default(''),
  type: z.enum(['', ...PLACE_TYPES], 'Loại địa điểm không có').default(''),
  q: z
    .string()
    .max(100, 'Từ tìm kiếm tối đa 100 ký tự')
    // NFC: có máy gõ "ầ" thành 3 ký tự rời, gộp lại thì mới so được. \p{Cc}: ký tự điều khiển, database không nhận
    .transform((text) =>
      text
        .normalize('NFC')
        .replace(/[\s\p{Cc}]+/gu, ' ')
        .trim(),
    )
    .default(''),
});

export type PlaceFilter = z.infer<typeof placeFilterSchema>;
