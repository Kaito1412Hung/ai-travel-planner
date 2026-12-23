import type { PlaceFilter } from "@/lib/places";

/** Danh sách đủ mọi địa điểm */
export const ALL_HREF = "/kham-pha?xem=tat-ca";

/** Địa chỉ của trang Khám phá với bộ lọc này, ô nào trống thì bỏ qua cho gọn. Trống hết thì ra danh sách đủ */
export function filterHref({ q, city, type }: PlaceFilter) {
  const params = new URLSearchParams();
  if (city) params.set("noi", city);
  if (type) params.set("loai", type);
  if (q) params.set("q", q);
  return params.size > 0 ? `/kham-pha?${params}` : ALL_HREF;
}
