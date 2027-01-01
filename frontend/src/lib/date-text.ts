/** Ngày kiểu Việt Nam theo giờ Việt Nam: "2026-12-25T18:00:00Z" → "26/12/2026", ngày và tháng luôn đủ 2 số */
export const dateText = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
