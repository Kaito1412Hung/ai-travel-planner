/** Loại địa điểm, khớp với CHECK của cột places.type */
export const PLACE_TYPES = ['bien', 'nui-rung', 'di-tich', 'pho-cho'] as const;

/** Điểm đến, kèm ảnh đại diện là địa điểm đầu tiên của nơi đó */
export interface City {
  slug: string;
  name: string;
  province: string;
  region: string;
  placeCount: number;
  coverName: string;
  coverPhoto: string;
}

/** Phần đủ để hiện thẻ địa điểm trong danh sách */
export interface PlaceSummary {
  slug: string;
  name: string;
  /** slug của điểm đến */
  city: string;
  cityName: string;
  type: (typeof PLACE_TYPES)[number];
  note: string;
  /** Mã ảnh Unsplash, hoặc "commons/..." là Wikimedia Commons */
  photo: string;
  photoBy: string;
  /** Chỉ ảnh Commons mới có, còn lại là chuỗi rỗng */
  license: string;
  lat: number;
  lng: number;
}

/** Đầy đủ cho trang chi tiết */
export interface Place extends PlaceSummary {
  best: string;
  stay: string;
  ticket: string;
  area: string;
  about: string[];
  /** Giờ dạng 07:30, chưa rõ thì cả hai là chuỗi rỗng. Mở cả ngày là 00:00 đến 24:00 */
  opens: string;
  closes: string;
  /** Chưa có thì là chuỗi rỗng */
  address: string;
}
