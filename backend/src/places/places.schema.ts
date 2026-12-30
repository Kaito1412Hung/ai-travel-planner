import { z } from 'zod';
import { cleanText } from '../common/clean-text.js';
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
  q: z.string().max(100, 'Từ tìm kiếm tối đa 100 ký tự').overwrite(cleanText).default(''),
});

/** Ô chữ bắt buộc. max khớp với độ dài cột trong database */
const text = (label: string, max: number) =>
  z
    .string(`Vui lòng nhập ${label}`)
    .overwrite(cleanText)
    .min(1, `Vui lòng nhập ${label}`)
    .max(max, `Tối đa ${max} ký tự`);

/** Toạ độ ngoài khoảng này là không ở Việt Nam */
const coordinate = (min: number, max: number) =>
  z
    .number('Vị trí chưa đúng, ví dụ 16.0612, 108.2272')
    .min(min, 'Vị trí này không nằm ở Việt Nam')
    .max(max, 'Vị trí này không nằm ở Việt Nam');

/** Giờ dạng 07:30, để trống là chưa rõ. Mở cả ngày là 00:00 đến 24:00 */
const time = (pattern: RegExp) => z.string('Giờ chưa đúng').regex(pattern, 'Giờ chưa đúng, ví dụ 07:30').default('');

const COMMONS = 'commons/';
const PHOTO = /^(\d{10,13}-[0-9a-f]{12}|commons\/[0-9a-f]\/[0-9a-f]{2}\/[^/]+\.(jpe?g|png))$/i;
/** Ảnh tải từ máy, mã do place-photos.controller.ts trả về */
const UPLOADED = /^upload\/[1-9]\d{0,8}$/;

/** Dữ liệu admin gửi lên khi thêm hoặc sửa một địa điểm */
export const placeSchema = z
  .object({
    name: text('tên địa điểm', 100),
    city: z.string('Vui lòng chọn điểm đến').min(1, 'Vui lòng chọn điểm đến').max(60, 'Không có điểm đến này'),
    type: z.enum(PLACE_TYPES, 'Vui lòng chọn loại'),
    note: text('câu mô tả ngắn', 150),
    photo: text('địa chỉ ảnh hoặc chọn ảnh từ máy', 300).refine(
      (photo) => PHOTO.test(photo) || UPLOADED.test(photo),
      'Chỉ nhận ảnh tải từ máy, hoặc địa chỉ ảnh của Unsplash, Wikimedia Commons',
    ),
    photoBy: text('tên người chụp', 100),
    license: z.string('Giấy phép chưa đúng').overwrite(cleanText).max(50, 'Tối đa 50 ký tự').default(''),
    lat: coordinate(6, 24),
    lng: coordinate(102, 118),
    best: text('thời gian nên đi', 100),
    stay: text('thời gian chơi', 60),
    ticket: text('giá vé', 100),
    area: text('khu vực', 100),
    opens: time(/^(([01]\d|2[0-3]):[0-5]\d)?$/),
    closes: time(/^(([01]\d|2[0-3]):[0-5]\d|24:00)?$/),
    address: z.string('Địa chỉ chưa đúng').overwrite(cleanText).max(200, 'Tối đa 200 ký tự').default(''),
    about: z
      .array(z.string('Bài giới thiệu chưa đúng'), 'Vui lòng nhập bài giới thiệu')
      .overwrite((paragraphs) => paragraphs.map(cleanText).filter(Boolean))
      .min(1, 'Vui lòng nhập bài giới thiệu')
      .max(8, 'Tối đa 8 đoạn')
      .refine((paragraphs) => paragraphs.every(({ length }) => length <= 1000), 'Mỗi đoạn tối đa 1000 ký tự'),
  })
  .refine(({ photo, license }) => !photo.startsWith(COMMONS) || license, {
    path: ['license'],
    message: 'Ảnh Wikimedia Commons phải ghi giấy phép',
  })
  .refine(({ opens, closes }) => opens || !closes, { path: ['opens'], message: 'Vui lòng chọn giờ mở cửa' })
  .refine(({ opens, closes }) => closes || !opens, { path: ['closes'], message: 'Vui lòng chọn giờ đóng cửa' })
  .refine(({ opens, closes }) => !opens || opens !== closes, {
    path: ['closes'],
    message: 'Giờ đóng cửa phải khác giờ mở cửa',
  })
  // Chỉ ảnh Commons cần giấy phép: Unsplash dùng chung một giấy phép, ảnh tải từ máy là của mình
  .transform((place) => ({ ...place, license: place.photo.startsWith(COMMONS) ? place.license : '' }));

/** Địa chỉ ảnh admin dán vào */
export const photoLinkSchema = z.object({
  link: z
    .url({ protocol: /^https?$/, error: 'Địa chỉ ảnh phải bắt đầu bằng https://' })
    .max(4000, 'Địa chỉ ảnh dài quá'),
});

export type PhotoLinkDto = z.infer<typeof photoLinkSchema>;
export type PlaceFilter = z.infer<typeof placeFilterSchema>;
export type PlaceDto = z.infer<typeof placeSchema>;
