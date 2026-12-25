import { NORTH } from "./data/mien-bac";
import { SOUTH } from "./data/mien-nam";
import { CENTRAL } from "./data/mien-trung";
import { plain } from "./plain";

/**
 * Địa điểm mẫu để làm giao diện trước, nội dung nằm trong thư mục data, mỗi miền một file.
 * Khi backend có bảng địa điểm thì dữ liệu này chuyển vào database.
 */
export interface Place {
  /** Tên không dấu, nằm trên địa chỉ /dia-diem/cau-rong */
  slug: string;
  name: string;
  /** slug của nơi đó trong CITIES */
  city: string;
  /** slug của loại trong PLACE_TYPES */
  type: string;
  note: string;
  /** Mã ảnh trên Unsplash, hoặc "commons/..." là ảnh trên Wikimedia Commons */
  photo: string;
  photoBy: string;
  /** Giấy phép của ảnh, chỉ ảnh Commons mới ghi */
  license?: string;
  lat: number;
  lng: number;
  /** Nên đi lúc nào */
  best: string;
  /** Chơi bao lâu */
  stay: string;
  /** Giá vé, tra tháng 12/2026. Không chắc thì ghi "Xem giá tại cổng", đừng đoán */
  ticket: string;
  area: string;
  /** 2 đoạn giới thiệu */
  about: string[];
}

/** Các nơi để chọn khi tìm kiếm. province: tỉnh, thành theo 34 tỉnh từ 1/7/2025 */
export const CITIES = [
  {
    slug: "da-lat",
    name: "Đà Lạt",
    province: "Lâm Đồng",
    region: "Miền Trung",
  },
  {
    slug: "da-nang",
    name: "Đà Nẵng",
    province: "Đà Nẵng",
    region: "Miền Trung",
  },
  {
    slug: "vung-tau",
    name: "Vũng Tàu",
    province: "TP.HCM",
    region: "Miền Nam",
  },
  { slug: "hoi-an", name: "Hội An", province: "Đà Nẵng", region: "Miền Trung" },
  { slug: "hue", name: "Huế", province: "Huế", region: "Miền Trung" },
  { slug: "ha-noi", name: "Hà Nội", province: "Hà Nội", region: "Miền Bắc" },
  {
    slug: "ha-long",
    name: "Hạ Long",
    province: "Quảng Ninh",
    region: "Miền Bắc",
  },
  {
    slug: "ninh-binh",
    name: "Ninh Bình",
    province: "Ninh Bình",
    region: "Miền Bắc",
  },
  { slug: "sa-pa", name: "Sa Pa", province: "Lào Cai", region: "Miền Bắc" },
  {
    slug: "nha-trang",
    name: "Nha Trang",
    province: "Khánh Hòa",
    region: "Miền Trung",
  },
  {
    slug: "phu-quoc",
    name: "Phú Quốc",
    province: "An Giang",
    region: "Miền Nam",
  },
  { slug: "tp-hcm", name: "TP.HCM", province: "TP.HCM", region: "Miền Nam" },
  {
    slug: "ha-giang",
    name: "Hà Giang",
    province: "Tuyên Quang",
    region: "Miền Bắc",
  },
  {
    slug: "cao-bang",
    name: "Cao Bằng",
    province: "Cao Bằng",
    region: "Miền Bắc",
  },
  {
    slug: "quy-nhon",
    name: "Quy Nhơn",
    province: "Gia Lai",
    region: "Miền Trung",
  },
  { slug: "can-tho", name: "Cần Thơ", province: "Cần Thơ", region: "Miền Nam" },
  {
    slug: "phong-nha",
    name: "Phong Nha",
    province: "Quảng Trị",
    region: "Miền Trung",
  },
  {
    slug: "hai-phong",
    name: "Hải Phòng",
    province: "Hải Phòng",
    region: "Miền Bắc",
  },
  {
    slug: "mu-cang-chai",
    name: "Mù Cang Chải",
    province: "Lào Cai",
    region: "Miền Bắc",
  },
  {
    slug: "moc-chau",
    name: "Mộc Châu",
    province: "Sơn La",
    region: "Miền Bắc",
  },
  { slug: "son-la", name: "Sơn La", province: "Sơn La", region: "Miền Bắc" },
  {
    slug: "dien-bien",
    name: "Điện Biên",
    province: "Điện Biên",
    region: "Miền Bắc",
  },
  {
    slug: "lai-chau",
    name: "Lai Châu",
    province: "Lai Châu",
    region: "Miền Bắc",
  },
  {
    slug: "mai-chau",
    name: "Mai Châu",
    province: "Phú Thọ",
    region: "Miền Bắc",
  },
  { slug: "phu-tho", name: "Phú Thọ", province: "Phú Thọ", region: "Miền Bắc" },
  { slug: "tam-dao", name: "Tam Đảo", province: "Phú Thọ", region: "Miền Bắc" },
  {
    slug: "tuyen-quang",
    name: "Tuyên Quang",
    province: "Tuyên Quang",
    region: "Miền Bắc",
  },
  {
    slug: "thai-nguyen",
    name: "Thái Nguyên",
    province: "Thái Nguyên",
    region: "Miền Bắc",
  },
  {
    slug: "lang-son",
    name: "Lạng Sơn",
    province: "Lạng Sơn",
    region: "Miền Bắc",
  },
  {
    slug: "bac-ninh",
    name: "Bắc Ninh",
    province: "Bắc Ninh",
    region: "Miền Bắc",
  },
  {
    slug: "hung-yen",
    name: "Hưng Yên",
    province: "Hưng Yên",
    region: "Miền Bắc",
  },
  {
    slug: "nam-dinh",
    name: "Nam Định",
    province: "Ninh Bình",
    region: "Miền Bắc",
  },
  {
    slug: "yen-tu",
    name: "Yên Tử",
    province: "Quảng Ninh",
    region: "Miền Bắc",
  },
  { slug: "co-to", name: "Cô Tô", province: "Quảng Ninh", region: "Miền Bắc" },
  {
    slug: "binh-lieu",
    name: "Bình Liêu",
    province: "Quảng Ninh",
    region: "Miền Bắc",
  },
  {
    slug: "thanh-hoa",
    name: "Thanh Hóa",
    province: "Thanh Hóa",
    region: "Miền Trung",
  },
  {
    slug: "nghe-an",
    name: "Nghệ An",
    province: "Nghệ An",
    region: "Miền Trung",
  },
  {
    slug: "ha-tinh",
    name: "Hà Tĩnh",
    province: "Hà Tĩnh",
    region: "Miền Trung",
  },
  {
    slug: "dong-hoi",
    name: "Đồng Hới",
    province: "Quảng Trị",
    region: "Miền Trung",
  },
  {
    slug: "quang-tri",
    name: "Quảng Trị",
    province: "Quảng Trị",
    region: "Miền Trung",
  },
  {
    slug: "quang-ngai",
    name: "Quảng Ngãi",
    province: "Quảng Ngãi",
    region: "Miền Trung",
  },
  {
    slug: "kon-tum",
    name: "Kon Tum",
    province: "Quảng Ngãi",
    region: "Miền Trung",
  },
  { slug: "pleiku", name: "Pleiku", province: "Gia Lai", region: "Miền Trung" },
  {
    slug: "phu-yen",
    name: "Phú Yên",
    province: "Đắk Lắk",
    region: "Miền Trung",
  },
  {
    slug: "buon-ma-thuot",
    name: "Buôn Ma Thuột",
    province: "Đắk Lắk",
    region: "Miền Trung",
  },
  {
    slug: "cam-ranh",
    name: "Cam Ranh",
    province: "Khánh Hòa",
    region: "Miền Trung",
  },
  {
    slug: "phan-rang",
    name: "Phan Rang",
    province: "Khánh Hòa",
    region: "Miền Trung",
  },
  {
    slug: "mui-ne",
    name: "Mũi Né",
    province: "Lâm Đồng",
    region: "Miền Trung",
  },
  {
    slug: "phu-quy",
    name: "Phú Quý",
    province: "Lâm Đồng",
    region: "Miền Trung",
  },
  { slug: "con-dao", name: "Côn Đảo", province: "TP.HCM", region: "Miền Nam" },
  {
    slug: "tay-ninh",
    name: "Tây Ninh",
    province: "Tây Ninh",
    region: "Miền Nam",
  },
  {
    slug: "dong-nai",
    name: "Đồng Nai",
    province: "Đồng Nai",
    region: "Miền Nam",
  },
  {
    slug: "chau-doc",
    name: "Châu Đốc",
    province: "An Giang",
    region: "Miền Nam",
  },
  {
    slug: "ha-tien",
    name: "Hà Tiên",
    province: "An Giang",
    region: "Miền Nam",
  },
  { slug: "nam-du", name: "Nam Du", province: "An Giang", region: "Miền Nam" },
  { slug: "my-tho", name: "Mỹ Tho", province: "Đồng Tháp", region: "Miền Nam" },
  {
    slug: "dong-thap",
    name: "Đồng Tháp",
    province: "Đồng Tháp",
    region: "Miền Nam",
  },
  {
    slug: "ben-tre",
    name: "Bến Tre",
    province: "Vĩnh Long",
    region: "Miền Nam",
  },
  {
    slug: "vinh-long",
    name: "Vĩnh Long",
    province: "Vĩnh Long",
    region: "Miền Nam",
  },
  {
    slug: "tra-vinh",
    name: "Trà Vinh",
    province: "Vĩnh Long",
    region: "Miền Nam",
  },
  {
    slug: "soc-trang",
    name: "Sóc Trăng",
    province: "Cần Thơ",
    region: "Miền Nam",
  },
  {
    slug: "bac-lieu",
    name: "Bạc Liêu",
    province: "Cà Mau",
    region: "Miền Nam",
  },
  { slug: "ca-mau", name: "Cà Mau", province: "Cà Mau", region: "Miền Nam" },
];

export const REGIONS = ["Miền Bắc", "Miền Trung", "Miền Nam"];

export const PLACE_TYPES = [
  { slug: "bien", name: "Biển" },
  { slug: "nui-rung", name: "Núi rừng" },
  { slug: "di-tich", name: "Di tích" },
  { slug: "pho-cho", name: "Phố và chợ" },
];

export const PLACES: Place[] = [...NORTH, ...CENTRAL, ...SOUTH];

export type City = (typeof CITIES)[number];

const COMMONS = "commons/";

/** Xếp theo bảng chữ cái, dành cho ô chọn điểm đến */
export const CITIES_BY_NAME = [...CITIES].sort((a, b) =>
  a.name.localeCompare(b.name, "vi"),
);

/** Các mục tự chọn cho trang chủ và trang Khám phá */
export const POPULAR_CITIES = [
  "da-nang",
  "ha-noi",
  "da-lat",
  "phu-quoc",
  "hoi-an",
  "nha-trang",
  "ha-long",
  "hue",
  "vung-tau",
  "ninh-binh",
  "tp-hcm",
  "sa-pa",
];
export const MUST_SEE = [
  "Vịnh Hạ Long",
  "Phố cổ Hội An",
  "Cầu Vàng Bà Nà",
  "Tràng An",
  "Đại Nội Huế",
  "Fansipan",
  "Bãi Khem",
  "Hồ Tuyền Lâm",
];
export const BEACHES = [
  "Bãi Khem",
  "Biển Nha Trang",
  "Mũi Nghê",
  "Hòn Bà",
  "Biển Mỹ Khê",
];

/**
 * Địa chỉ ảnh. wide: ảnh tràn hết màn hình, cần nét hơn. Commons chỉ có sẵn vài cỡ, 1280 và 1920 là hai trong số đó.
 * next.config.ts chỉ cho phép đúng các dạng địa chỉ này, đổi thì phải đổi cả hai chỗ
 */
export function photoUrl(photo: string, wide = false) {
  if (photo.startsWith(COMMONS)) {
    const path = photo.slice(COMMONS.length).split("/").map(encodeURIComponent);
    return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path.join("/")}/${wide ? 1920 : 1280}px-${path.at(-1)}`;
  }
  return `https://images.unsplash.com/photo-${photo}?w=${wide ? 2400 : 1400}&q=80`;
}

/** Trang gốc của ảnh Commons, có tên người chụp và giấy phép. Ảnh Unsplash thì không có */
export const commonsPage = ({ photo }: Place) =>
  photo.startsWith(COMMONS)
    ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.split("/").at(-1) ?? "")}`
    : undefined;

/** Dòng ghi nguồn khi rê chuột vào ảnh */
export const photoCredit = ({ photoBy, license }: Place) =>
  license
    ? `Ảnh: ${photoBy} / Wikimedia Commons (${license})`
    : `Ảnh: ${photoBy} / Unsplash`;

const nameOf = (list: { slug: string; name: string }[], slug: string) =>
  list.find((item) => item.slug === slug)?.name ?? "";

export const cityName = (slug: string) => nameOf(CITIES, slug);
export const typeName = (slug: string) => nameOf(PLACE_TYPES, slug);
export const countIn = (city: string) =>
  PLACES.filter((place) => place.city === city).length;

/** "Cầu Rồng, Đà Nẵng". Tên đã có sẵn nơi đó (Vịnh Hạ Long) thì không lặp lại */
export function fullName({ name, city }: Place) {
  const area = cityName(city);
  return name.includes(area) ? name : `${name}, ${area}`;
}

/** Ảnh đại diện của một nơi: lấy địa điểm đầu tiên của nơi đó */
export const coverOf = (city: string) =>
  PLACES.find((place) => place.city === city);

/** Ảnh lớn đầu trang của các nơi này */
export const slidesOf = (cities: string[]) =>
  cities.flatMap((city) => {
    const place = coverOf(city);
    if (!place) return [];
    return { src: photoUrl(place.photo, true), caption: fullName(place) };
  });

export const placeHref = (place: Place) => `/dia-diem/${place.slug}`;
export const findPlace = (slug: string) =>
  PLACES.find((place) => place.slug === slug);

/** Khoảng cách đường thẳng giữa hai nơi, tính bằng km (công thức haversine: trái đất tròn nên không dùng Pytago được) */
function distanceKm(a: Place, b: Place) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** Mọi nơi khác kèm khoảng cách, gần nhất đứng trước */
export function placesByDistance(from: Place) {
  return PLACES.filter((place) => place !== from)
    .map((place) => ({ place, km: distanceKm(from, place) }))
    .sort((a, b) => a.km - b.km);
}

/** Lấy địa điểm theo tên, giữ đúng thứ tự */
export const pickPlaces = (names: string[]) =>
  names.flatMap((name) => PLACES.find((place) => place.name === name) ?? []);

/** Địa điểm của một miền, xếp xen kẽ các nơi để không bị 6 thẻ Đà Nẵng nằm liền nhau */
export function placesInRegion(region: string) {
  const groups = CITIES.filter((city) => city.region === region).map((city) =>
    PLACES.filter((place) => place.city === city.slug),
  );
  const longest = Math.max(...groups.map((group) => group.length));
  return Array.from({ length: longest }, (_, index) =>
    groups.flatMap((group) => group[index] ?? []),
  ).flat();
}

export interface PlaceFilter {
  q: string;
  city: string;
  type: string;
}

/** Chữ dùng để tìm: tên, nơi, tỉnh, loại và mô tả, đã bỏ dấu. Dấu / để không ghép nhầm hai phần cạnh nhau */
const searchText = (place: Place) =>
  plain(
    [
      "",
      place.name,
      nameOf(CITIES, place.city),
      CITIES.find(({ slug }) => slug === place.city)?.province ?? "",
      nameOf(PLACE_TYPES, place.type),
      place.note,
    ].join(" / "),
  );

/**
 * Có chỗ khớp nguyên cụm vừa gõ thì chỉ lấy những chỗ đó ("An Giang" không ra Hà Giang),
 * không có thì tìm theo từng từ rời ("cầu đà nẵng" vẫn ra Cầu Rồng)
 */
export function searchPlaces({ q, city, type }: PlaceFilter) {
  const words = plain(q).split(/\s+/).filter(Boolean);
  const places = PLACES.filter(
    (place) => (!city || place.city === city) && (!type || place.type === type),
  );
  const phrase = ` ${words.join(" ")}`;
  const exact = places.filter((place) => searchText(place).includes(phrase));
  if (exact.length > 0) return exact;
  return places.filter((place) => {
    const text = searchText(place);
    return words.every((word) => text.includes(word));
  });
}
