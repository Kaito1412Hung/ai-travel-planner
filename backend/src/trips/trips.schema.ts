import { z } from 'zod';
import { cleanLines, cleanText } from '../common/clean-text.js';
import { today } from '../common/today.js';

const MAX_DAYS = 30;
const MAX_YEARS_AHEAD = 2;

/** Cộng thêm ngày, năm vào ngày dạng 2027-01-10 */
function shift(date: string, { days = 0, years = 0 }) {
  const result = new Date(`${date}T00:00:00Z`);
  result.setUTCFullYear(result.getUTCFullYear() + years);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}

/** Dữ liệu gửi lên khi tạo chuyến đi */
export const tripSchema = z
  .object({
    // Để trống thì tự đặt "Chuyến đi Đà Nẵng"
    name: z.string('Tên chuyến chưa đúng').overwrite(cleanText).max(100, 'Tối đa 100 ký tự').default(''),
    city: z.string('Vui lòng chọn điểm đến').min(1, 'Vui lòng chọn điểm đến').max(60, 'Không có điểm đến này'),
    // abort: ngày sai (trống, 30/02) thì dừng ở đây, các phép so ngày bên dưới không chạy
    startDate: z.iso.date({ error: 'Vui lòng chọn ngày đi', abort: true }),
    endDate: z.iso.date({ error: 'Vui lòng chọn ngày về', abort: true }),
    people: z.int('Số người chưa đúng').min(1, 'Phải có ít nhất 1 người').max(50, 'Tối đa 50 người'),
    note: z.string('Ghi chú chưa đúng').overwrite(cleanLines).max(500, 'Tối đa 500 ký tự').default(''),
  })
  .refine(({ startDate }) => startDate >= today(), { path: ['startDate'], message: 'Ngày đi đã qua rồi' })
  .refine(({ startDate }) => startDate <= shift(today(), { years: MAX_YEARS_AHEAD }), {
    path: ['startDate'],
    message: `Chỉ lên lịch trước tối đa ${MAX_YEARS_AHEAD} năm`,
  })
  .refine(({ startDate, endDate }) => endDate >= startDate, {
    path: ['endDate'],
    message: 'Ngày về phải sau ngày đi',
  })
  .refine(({ startDate, endDate }) => endDate <= shift(startDate, { days: MAX_DAYS - 1 }), {
    path: ['endDate'],
    message: `Một chuyến dài tối đa ${MAX_DAYS} ngày`,
  });

export type TripDto = z.infer<typeof tripSchema>;
