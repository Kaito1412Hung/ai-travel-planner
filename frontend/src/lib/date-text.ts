/** Ngày kiểu Việt Nam theo giờ Việt Nam: "2026-12-25T18:00:00Z" → "26/12/2026" */
export const dateText = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
