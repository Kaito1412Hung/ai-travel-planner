/** Khuôn dữ liệu chuyến đi và các hàm về ngày. Ngày luôn ở dạng 2027-01-10 nên so sánh như so chữ được */

export interface Trip {
  id: number;
  name: string;
  /** slug của điểm đến */
  city: string;
  cityName: string;
  /** null: điểm đến không còn địa điểm nào nên không có ảnh */
  coverPhoto: string | null;
  startDate: string;
  endDate: string;
  people: number;
  note: string;
}

/** Khớp với giới hạn ở backend (trips.schema.ts) */
export const MAX_PEOPLE = 50;
export const MAX_DAYS = 30;
export const MAX_YEARS_AHEAD = 2;

const DAY_MS = 24 * 60 * 60 * 1000;

/** Ngày hôm nay ở Việt Nam */
export const today = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });

export const addDays = (date: string, days: number) =>
  new Date(Date.parse(date) + days * DAY_MS).toISOString().slice(0, 10);

/** Đi từ ngày này tới ngày kia là mấy ngày, tính cả hai đầu */
const countDays = (start: string, end: string) =>
  (Date.parse(end) - Date.parse(start)) / DAY_MS + 1;

/** "4 ngày 3 đêm" */
export function tripLength(start: string, end: string) {
  const days = countDays(start, end);
  return days === 1 ? "Đi về trong ngày" : `${days} ngày ${days - 1} đêm`;
}

/** "10/01 đến 13/01/2027". Khác năm thì ghi đủ cả hai năm */
export function tripDates(start: string, end: string) {
  const [startYear, startMonth, startDay] = start.split("-");
  const [endYear, endMonth, endDay] = end.split("-");
  const last = `${endDay}/${endMonth}/${endYear}`;
  if (start === end) return last;
  const first = `${startDay}/${startMonth}`;
  return `${startYear === endYear ? first : `${first}/${startYear}`} đến ${last}`;
}

const NEW_TRIP = "/tao-chuyen-di";

/** Địa chỉ form tạo chuyến, chọn sẵn những gì đã biết: /tao-chuyen-di?den=da-nang&ngay=3&nguoi=4 */
export function newTripHref(
  chosen: { den?: string; ngay?: string; nguoi?: string } = {},
) {
  const params = new URLSearchParams(
    Object.entries(chosen).filter(([, value]) => value),
  );
  return params.size > 0 ? `${NEW_TRIP}?${params}` : NEW_TRIP;
}

/**
 * Đăng nhập xong thì đi đâu, lấy từ ?tiep=... trên địa chỉ.
 * Chỉ nhận form tạo chuyến, còn lại về trang chủ: để kẻ xấu không gài link đưa người dùng sang web khác được
 */
export const pathAfterLogin = (tiep: string | string[] | undefined) =>
  typeof tiep === "string" &&
  (tiep === NEW_TRIP || tiep.startsWith(`${NEW_TRIP}?`))
    ? tiep
    : "/";
