import { cache } from "react";
import { BACKEND_URL } from "./backend-url";
import type { City, Place, PlaceFilter, PlaceSummary } from "./places";

/**
 * Lấy địa điểm từ backend. Chỉ gọi trong Server Component.
 * no-store: admin sửa xong là khách thấy ngay, không giữ bản cũ.
 * cache(): nhiều mục trong cùng một trang cần thì chỉ hỏi backend 1 lần
 */
const get = (path: string) =>
  fetch(`${BACKEND_URL}/api/${path}`, { cache: "no-store" });

async function getJson(path: string) {
  const res = await get(path);
  if (!res.ok) throw new Error(`Không lấy được ${path} (${res.status})`);
  return res.json();
}

/** Các điểm đến đang có địa điểm */
export const getCities = cache(
  async (): Promise<City[]> => (await getJson("cities")).cities,
);

/** Cho menu và chân trang: backend đang tắt thì để trống, các trang khác (đăng nhập, giới thiệu...) vẫn mở được */
export const getCitiesOrNone = () => getCities().catch((): City[] => []);

/** Mọi địa điểm, chỉ có phần đủ để hiện thẻ */
export const getPlaces = cache(
  async (): Promise<PlaceSummary[]> => (await getJson("places")).places,
);

export async function searchPlaces({
  q,
  city,
  type,
}: PlaceFilter): Promise<PlaceSummary[]> {
  const params = new URLSearchParams({ q, city, type });
  return (await getJson(`places?${params}`)).places;
}

/** Đầy đủ một địa điểm, không có thì null */
export const findPlace = cache(async (slug: string): Promise<Place | null> => {
  const path = `places/${encodeURIComponent(slug)}`;
  const res = await get(path);
  if (res.status === 404 || res.status === 400) return null; // 400: địa chỉ gõ bậy
  if (!res.ok) throw new Error(`Không lấy được ${path} (${res.status})`);
  return (await res.json()).place;
});
