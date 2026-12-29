import type { Account } from "./session";
import { NEW_TRIP } from "./trips";

/**
 * Trang muốn quay lại sau khi đăng nhập, lấy từ ?tiep=... trên địa chỉ.
 * Chỉ nhận form tạo chuyến, còn lại về trang chủ: để kẻ xấu không gài link đưa người dùng sang web khác được
 */
export const pathAfterLogin = (tiep: string | string[] | undefined) =>
  typeof tiep === "string" &&
  (tiep === NEW_TRIP || tiep.startsWith(`${NEW_TRIP}?`))
    ? tiep
    : "/";

/** Không có trang nào chờ sẵn thì admin vào Dashboard, người thường về trang chủ */
export const pathFor = (role: Account["role"], next: string) =>
  next === "/" && role === "admin" ? "/quan-ly" : next;
