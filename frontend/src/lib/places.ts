/** Khuôn dữ liệu địa điểm và các hàm dùng chung. Dữ liệu lấy từ backend, xem places-api.ts */

/** Điểm đến, kèm ảnh đại diện là địa điểm đầu tiên của nơi đó */
export interface City {
  slug: string;
  name: string;
  /** Theo 34 tỉnh, thành từ 1/7/2025 */
  province: string;
  region: string;
  placeCount: number;
  coverName: string;
  coverPhoto: string;
}

/** Phần đủ để hiện thẻ địa điểm */
export interface PlaceSummary {
  /** Tên không dấu, nằm trên địa chỉ /dia-diem/cau-rong */
  slug: string;
  name: string;
  /** slug của điểm đến */
  city: string;
  cityName: string;
  /** slug của loại trong PLACE_TYPES */
  type: string;
  note: string;
  /** Mã ảnh trên Unsplash, "commons/..." là ảnh trên Wikimedia Commons, "upload/12" là ảnh admin tải lên */
  photo: string;
  photoBy: string;
  /** Giấy phép của ảnh, chỉ ảnh Commons mới có */
  license: string;
  lat: number;
  lng: number;
}

/** Đầy đủ cho trang chi tiết */
export interface Place extends PlaceSummary {
  /** Nên đi lúc nào */
  best: string;
  /** Chơi bao lâu */
  stay: string;
  ticket: string;
  area: string;
  /** Các đoạn giới thiệu */
  about: string[];
  /** Giờ dạng 07:30, chưa rõ thì cả hai trống. Mở cả ngày là 00:00 đến 24:00 */
  opens: string;
  closes: string;
  /** Chưa có thì trống */
  address: string;
}

export interface PlaceFilter {
  q: string;
  city: string;
  type: string;
}

export const REGIONS = ["Miền Bắc", "Miền Trung", "Miền Nam"];

export const PLACE_TYPES = [
  { slug: "bien", name: "Biển" },
  { slug: "nui-rung", name: "Núi rừng" },
  { slug: "di-tich", name: "Di tích" },
  { slug: "pho-cho", name: "Phố và chợ" },
];

/** Các mục tự chọn cho trang chủ và trang Khám phá, ghi bằng slug */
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
  "vinh-ha-long",
  "pho-co-hoi-an",
  "cau-vang-ba-na",
  "trang-an",
  "dai-noi-hue",
  "fansipan",
  "bai-khem",
  "ho-tuyen-lam",
];
export const BEACHES = [
  "bai-khem",
  "bien-nha-trang",
  "mui-nghe",
  "hon-ba",
  "bien-my-khe",
];

const COMMONS = "commons/";
const UPLOAD = "upload/";

/** Ảnh admin tải lên, nằm trong database của mình */
export const isUploaded = (photo: string) => photo.startsWith(UPLOAD);

/**
 * Địa chỉ ảnh. wide: ảnh tràn hết màn hình, cần nét hơn. Commons chỉ có sẵn vài cỡ, 1280 và 1920 là hai trong số đó.
 * next.config.ts chỉ cho phép đúng các dạng địa chỉ này, đổi thì phải đổi cả hai chỗ
 */
export function photoUrl(photo: string, wide = false) {
  if (isUploaded(photo))
    return `/api/place-photos/${photo.slice(UPLOAD.length)}`; // một cỡ 1920px dùng cho cả hai
  if (photo.startsWith(COMMONS)) {
    const path = photo.slice(COMMONS.length).split("/").map(encodeURIComponent);
    return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path.join("/")}/${wide ? 1920 : 1280}px-${path.at(-1)}`;
  }
  return `https://images.unsplash.com/photo-${photo}?w=${wide ? 2400 : 1400}&q=80`;
}

const UNSPLASH_LINK =
  /^https:\/\/images\.unsplash\.com\/photo-(\d{10,13}-[0-9a-f]{12})(?:\?|$)/;
const COMMONS_LINK =
  /^https:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/(?:thumb\/)?([0-9a-f]\/[0-9a-f]{2}\/[^/?]+)/;

/** Ngược với photoUrl(): đổi địa chỉ ảnh admin dán vào thành mã để lưu. Không phải ảnh của hai nơi này thì trả "", phải tải về web mình (PhotoField) */
export function photoCode(link: string) {
  const unsplash = UNSPLASH_LINK.exec(link.trim());
  if (unsplash) return unsplash[1];
  const commons = COMMONS_LINK.exec(link.trim());
  if (!commons) return "";
  try {
    return COMMONS + decodeURIComponent(commons[1]);
  } catch {
    return ""; // địa chỉ bị cắt giữa chừng, ví dụ "...%E1%BA"
  }
}

/** Chép link từ trang xem ảnh của Google (google.com/imgres?imgurl=...) thì lấy link ảnh thật nằm bên trong */
export function realPhotoLink(text: string) {
  const link = text.trim();
  if (!/^https:\/\/www\.google\.[a-z.]+\/imgres\?/.test(link)) return link;
  return new URL(link).searchParams.get("imgurl") ?? link;
}

/** Ảnh Commons phải ghi giấy phép, ảnh khác thì không */
export const needsLicense = (photo: string) => photo.startsWith(COMMONS);

/** Trang gốc của ảnh Commons, có tên người chụp và giấy phép. Ảnh Unsplash thì không có */
export const commonsPage = ({ photo }: PlaceSummary) =>
  photo.startsWith(COMMONS)
    ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.split("/").at(-1) ?? "")}`
    : undefined;

/** Dòng ghi nguồn khi rê chuột vào ảnh */
export function photoCredit({ photo, photoBy, license }: PlaceSummary) {
  if (isUploaded(photo)) return `Ảnh: ${photoBy}`;
  return license
    ? `Ảnh: ${photoBy} / Wikimedia Commons (${license})`
    : `Ảnh: ${photoBy} / Unsplash`;
}

/** "07:30" → "7:30" */
export const shortTime = (time: string) => time.replace(/^0/, "");

export const isAllDay = ({ opens, closes }: Pick<Place, "opens" | "closes">) =>
  opens === "00:00" && closes === "24:00";

/** "7:00 đến 17:30" hoặc "Cả ngày". Chưa rõ thì trống */
export function openHours(place: Pick<Place, "opens" | "closes">) {
  if (!place.opens) return "";
  if (isAllDay(place)) return "Cả ngày";
  return `${shortTime(place.opens)} đến ${shortTime(place.closes)}`;
}

export const typeName = (type: string) =>
  PLACE_TYPES.find(({ slug }) => slug === type)?.name ?? "";

export const placeHref = ({ slug }: PlaceSummary) => `/dia-diem/${slug}`;

/** "Cầu Rồng, Đà Nẵng". Tên đã có sẵn nơi đó (Vịnh Hạ Long) thì không lặp lại */
export const fullName = (name: string, cityName: string) =>
  name.includes(cityName) ? name : `${name}, ${cityName}`;

/** Lấy theo danh sách slug, giữ đúng thứ tự. Mục nào không còn thì bỏ qua */
export const pickBySlug = <T extends { slug: string }>(
  items: T[],
  slugs: string[],
) => slugs.flatMap((slug) => items.find((item) => item.slug === slug) ?? []);

/** Xếp theo bảng chữ cái, dành cho ô chọn điểm đến */
export const sortByName = <T extends { name: string }>(cities: T[]) =>
  cities.toSorted((a, b) => a.name.localeCompare(b.name, "vi"));

/** Ảnh lớn đầu trang của các nơi này */
export const slidesOf = (cities: City[], slugs: string[]) =>
  pickBySlug(cities, slugs).map(({ name, coverName, coverPhoto }) => ({
    src: photoUrl(coverPhoto, true),
    caption: fullName(coverName, name),
  }));

/** Khoảng cách đường thẳng giữa hai nơi, tính bằng km (công thức haversine: trái đất tròn nên không dùng Pytago được) */
function distanceKm(a: PlaceSummary, b: PlaceSummary) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** Mọi nơi khác kèm khoảng cách, gần nhất đứng trước */
export const byDistance = (places: PlaceSummary[], from: PlaceSummary) =>
  places
    .filter(({ slug }) => slug !== from.slug)
    .map((place) => ({ place, km: distanceKm(from, place) }))
    .sort((a, b) => a.km - b.km);

/** Địa điểm của các nơi này, xếp xen kẽ để không bị 6 thẻ Đà Nẵng nằm liền nhau */
export function mixCities(places: PlaceSummary[], cities: City[]) {
  const groups = cities.map(({ slug }) =>
    places.filter((place) => place.city === slug),
  );
  const longest = Math.max(0, ...groups.map((group) => group.length));
  return Array.from({ length: longest }, (_, index) =>
    groups.flatMap((group) => group[index] ?? []),
  ).flat();
}
