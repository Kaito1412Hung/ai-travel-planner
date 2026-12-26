import { z } from 'zod';
import { PLACE_TYPES } from './place.types.js';

/** Tên không dấu trên địa chỉ: cau-rong */
export const slugSchema = z
  .string()
  .max(120)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Địa chỉ không đúng dạng');

/**
 * Dọn chữ: bỏ khoảng trắng thừa và ký tự điều khiển (\p{Cc}, database không nhận).
 * NFC: có máy gõ "ầ" thành 3 ký tự rời, gộp lại thì mới so được
 */
const clean = (text: string) =>
  text
    .normalize('NFC')
    .replace(/[\s\p{Cc}]+/gu, ' ')
    .trim();

/** Bộ lọc trên địa chỉ: ?city=da-nang&type=bien&q=cau. Bỏ trống ô nào thì không lọc theo ô đó */
export const placeFilterSchema = z.object({
  city: slugSchema.or(z.literal('')).default(''),
  type: z.enum(['', ...PLACE_TYPES], 'Loại địa điểm không có').default(''),
  q: z.string().max(100, 'Từ tìm kiếm tối đa 100 ký tự').overwrite(clean).default(''),
});

/** Ô chữ bắt buộc. max khớp với độ dài cột trong database */
const text = (label: string, max: number) =>
  z.string(`Vui lòng nhập ${label}`).overwrite(clean).min(1, `Vui lòng nhập ${label}`).max(max, `Tối đa ${max} ký tự`);

/** Toạ độ ngoài khoảng này là không ở Việt Nam */
const coordinate = (min: number, max: number) =>
  z
    .number('Vị trí chưa đúng, ví dụ 16.0612, 108.2272')
    .min(min, 'Vị trí này không nằm ở Việt Nam')
    .max(max, 'Vị trí này không nằm ở Việt Nam');

const COMMONS = 'commons/';
const PHOTO = /^(\d{10,13}-[0-9a-f]{12}|commons\/[0-9a-f]\/[0-9a-f]{2}\/[^/]+\.(jpe?g|png))$/i;

/** Dữ liệu admin gửi lên khi thêm hoặc sửa một địa điểm */
export const placeSchema = z
  .object({
    name: text('tên địa điểm', 100),
    city: z.string('Vui lòng chọn điểm đến').min(1, 'Vui lòng chọn điểm đến').max(60, 'Không có điểm đến này'),
    type: z.enum(PLACE_TYPES, 'Vui lòng chọn loại'),
    note: text('câu mô tả ngắn', 150),
    photo: text('địa chỉ ảnh', 300).regex(PHOTO, 'Chỉ nhận địa chỉ ảnh của Unsplash hoặc Wikimedia Commons'),
    photoBy: text('tên người chụp', 100),
    license: z.string('Giấy phép chưa đúng').overwrite(clean).max(50, 'Tối đa 50 ký tự').default(''),
    lat: coordinate(6, 24),
    lng: coordinate(102, 118),
    best: text('thời gian nên đi', 100),
    stay: text('thời gian chơi', 60),
    ticket: text('giá vé', 100),
    area: text('khu vực', 100),
    about: z
      .array(z.string('Bài giới thiệu chưa đúng'), 'Vui lòng nhập bài giới thiệu')
      .overwrite((paragraphs) => paragraphs.map(clean).filter(Boolean))
      .min(1, 'Vui lòng nhập bài giới thiệu')
      .max(8, 'Tối đa 8 đoạn')
      .refine((paragraphs) => paragraphs.every(({ length }) => length <= 1000), 'Mỗi đoạn tối đa 1000 ký tự'),
  })
  .refine(({ photo, license }) => !photo.startsWith(COMMONS) || license, {
    path: ['license'],
    message: 'Ảnh Wikimedia Commons phải ghi giấy phép',
  })
  // Ảnh Unsplash dùng chung một giấy phép nên không lưu
  .transform((place) => ({ ...place, license: place.photo.startsWith(COMMONS) ? place.license : '' }));

export type PlaceFilter = z.infer<typeof placeFilterSchema>;
export type PlaceDto = z.infer<typeof placeSchema>;
