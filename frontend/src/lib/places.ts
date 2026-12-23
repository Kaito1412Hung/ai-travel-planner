/**
 * Địa điểm mẫu để làm giao diện trước. Khi backend có bảng địa điểm thì dữ liệu này chuyển vào database.
 * photo: mã ảnh trên Unsplash. lat, lng: toạ độ, để dành cho bản đồ
 */

export const CITIES = [
  { slug: "da-lat", name: "Đà Lạt", region: "Miền Trung" },
  { slug: "da-nang", name: "Đà Nẵng", region: "Miền Trung" },
  { slug: "vung-tau", name: "Vũng Tàu", region: "Miền Nam" },
  { slug: "hoi-an", name: "Hội An", region: "Miền Trung" },
  { slug: "hue", name: "Huế", region: "Miền Trung" },
  { slug: "ha-noi", name: "Hà Nội", region: "Miền Bắc" },
  { slug: "ha-long", name: "Hạ Long", region: "Miền Bắc" },
  { slug: "ninh-binh", name: "Ninh Bình", region: "Miền Bắc" },
  { slug: "sa-pa", name: "Sa Pa", region: "Miền Bắc" },
  { slug: "nha-trang", name: "Nha Trang", region: "Miền Trung" },
  { slug: "phu-quoc", name: "Phú Quốc", region: "Miền Nam" },
  { slug: "tp-hcm", name: "TP.HCM", region: "Miền Nam" },
  { slug: "ha-giang", name: "Hà Giang", region: "Miền Bắc" },
  { slug: "cao-bang", name: "Cao Bằng", region: "Miền Bắc" },
  { slug: "quy-nhon", name: "Quy Nhơn", region: "Miền Trung" },
  { slug: "can-tho", name: "Cần Thơ", region: "Miền Nam" },
  { slug: "phong-nha", name: "Phong Nha", region: "Miền Trung" },
];

export const REGIONS = ["Miền Bắc", "Miền Trung", "Miền Nam"];

export const PLACE_TYPES = [
  { slug: "bien", name: "Biển" },
  { slug: "nui-rung", name: "Núi rừng" },
  { slug: "di-tich", name: "Di tích" },
  { slug: "pho-cho", name: "Phố và chợ" },
];

export const PLACES = [
  {
    name: "Hồ Tuyền Lâm",
    city: "da-lat",
    type: "nui-rung",
    note: "Hồ rộng giữa rừng thông, hợp chèo thuyền và cắm trại",
    photo: "1556161650-55f8bf3b5609",
    photoBy: "Thái An",
    lat: 11.895,
    lng: 108.435,
  },
  {
    name: "Ga Đà Lạt",
    city: "da-lat",
    type: "di-tich",
    note: "Nhà ga cũ ba mái nhọn, kính màu",
    photo: "1654672281552-61427c541486",
    photoBy: "gau xam",
    lat: 11.941,
    lng: 108.455,
  },
  {
    name: "Nhà thờ Con Gà",
    city: "da-lat",
    type: "di-tich",
    note: "Tháp chuông cao có tượng gà trên đỉnh",
    photo: "1648210777529-fe379b3b14fc",
    photoBy: "Nguyen Khiem",
    lat: 11.936,
    lng: 108.437,
  },
  {
    name: "Đồi thông buổi sớm",
    city: "da-lat",
    type: "nui-rung",
    note: "Dậy sớm săn sương trên đồi",
    photo: "1678099006439-dba9e4d3f9f5",
    photoBy: "Pete Walls",
    lat: 11.98,
    lng: 108.5,
  },
  {
    name: "Cầu Rồng",
    city: "da-nang",
    type: "pho-cho",
    note: "Cầu hình rồng bắc qua sông Hàn",
    photo: "1781963577464-aae78aa7be67",
    photoBy: "Cong Long Vu",
    lat: 16.061,
    lng: 108.227,
  },
  {
    name: "Cầu Vàng Bà Nà",
    city: "da-nang",
    type: "nui-rung",
    note: "Cây cầu nằm trên đôi bàn tay đá khổng lồ",
    photo: "1741138327956-dfa75763b50d",
    photoBy: "Linda Gerbec",
    lat: 15.995,
    lng: 107.996,
  },
  {
    name: "Ngũ Hành Sơn",
    city: "da-nang",
    type: "di-tich",
    note: "Núi đá có chùa và hang động bên trong",
    photo: "1498747468843-5ec2ad31cb89",
    photoBy: "Jack Young",
    lat: 16.004,
    lng: 108.263,
  },
  {
    name: "Biển Mỹ Khê",
    city: "da-nang",
    type: "bien",
    note: "Bãi cát dài ngay trong thành phố",
    photo: "1723142282970-1fd415eec1ad",
    photoBy: "Jess Silaya",
    lat: 16.06,
    lng: 108.247,
  },
  {
    name: "Mũi Nghê",
    city: "da-nang",
    type: "bien",
    note: "Vách đá nhìn ra biển ở bán đảo Sơn Trà",
    photo: "1700795732606-ca0d780f9f77",
    photoBy: "Toàn Vinh",
    lat: 16.12,
    lng: 108.33,
  },
  {
    name: "Đèo Hải Vân",
    city: "da-nang",
    type: "nui-rung",
    note: "Cung đường đèo ven biển nối Huế và Đà Nẵng",
    photo: "1528606589862-7d68b7e3c95a",
    photoBy: "Jordan Opel",
    lat: 16.187,
    lng: 108.131,
  },
  {
    name: "Bãi Sau",
    city: "vung-tau",
    type: "bien",
    note: "Bãi tắm dài và đông vui nhất Vũng Tàu",
    photo: "1623596711744-c10ed15581d9",
    photoBy: "bovin wook",
    lat: 10.337,
    lng: 107.092,
  },
  {
    name: "Hòn Bà",
    city: "vung-tau",
    type: "bien",
    note: "Đảo nhỏ có miếu cổ, nước rút thì đi bộ ra được",
    photo: "1678785205231-90d61135750f",
    photoBy: "Mia Truong",
    lat: 10.322,
    lng: 107.092,
  },
  {
    name: "Tượng Chúa Kitô",
    city: "vung-tau",
    type: "di-tich",
    note: "Tượng lớn trên đỉnh núi Nhỏ, nhìn bao quát biển",
    photo: "1789482679462-9bc191494753",
    photoBy: "Tat Linh Nguyen",
    lat: 10.327,
    lng: 107.084,
  },
  {
    name: "Phố cổ Hội An",
    city: "hoi-an",
    type: "pho-cho",
    note: "Tường vàng, đèn lồng, thuyền trên sông Hoài",
    photo: "1691927644510-e8cc4a2a31ee",
    photoBy: "Hieu Do Quang",
    lat: 15.877,
    lng: 108.328,
  },
  {
    name: "Chợ đêm đèn lồng",
    city: "hoi-an",
    type: "pho-cho",
    note: "Cả dãy phố sáng đèn lồng khi trời tối",
    photo: "1691927644490-e1a24b366a5e",
    photoBy: "Hieu Do Quang",
    lat: 15.875,
    lng: 108.325,
  },
  {
    name: "Đại Nội Huế",
    city: "hue",
    type: "di-tich",
    note: "Hoàng thành của triều Nguyễn",
    photo: "1567272131881-8ce2275deb67",
    photoBy: "Veronica Reverse",
    lat: 16.47,
    lng: 107.577,
  },
  {
    name: "Chùa Thiên Mụ",
    city: "hue",
    type: "di-tich",
    note: "Tháp bảy tầng bên bờ sông Hương",
    photo: "1720098966886-1b888d86088b",
    photoBy: "Hongbin",
    lat: 16.453,
    lng: 107.545,
  },
  {
    name: "Hồ Gươm",
    city: "ha-noi",
    type: "pho-cho",
    note: "Cầu Thê Húc đỏ và hàng cây quanh hồ",
    photo: "1611195328596-d8dcf57f5cea",
    photoBy: "Harry Tran",
    lat: 21.029,
    lng: 105.852,
  },
  {
    name: "Văn Miếu Quốc Tử Giám",
    city: "ha-noi",
    type: "di-tich",
    note: "Trường đại học đầu tiên của nước ta",
    photo: "1713371887721-41d1e9b82b32",
    photoBy: "JM Eserjose",
    lat: 21.028,
    lng: 105.835,
  },
  {
    name: "Chùa Trấn Quốc",
    city: "ha-noi",
    type: "di-tich",
    note: "Ngôi chùa cổ bên hồ Tây",
    photo: "1712432144397-aa3da9dede31",
    photoBy: "BehindTheTmuna",
    lat: 21.048,
    lng: 105.837,
  },
  {
    name: "Phố đường tàu",
    city: "ha-noi",
    type: "pho-cho",
    note: "Quán cà phê sát đường ray, có lúc bị hạn chế ra vào",
    photo: "1758298597219-7302631af516",
    photoBy: "Florian Delée",
    lat: 21.03,
    lng: 105.843,
  },
  {
    name: "Vịnh Hạ Long",
    city: "ha-long",
    type: "bien",
    note: "Hàng nghìn đảo đá trên mặt nước xanh",
    photo: "1643029891412-92f9a81a8c16",
    photoBy: "Marina Lobato",
    lat: 20.91,
    lng: 107.18,
  },
  {
    name: "Tràng An",
    city: "ninh-binh",
    type: "nui-rung",
    note: "Ngồi thuyền len qua hang và núi đá",
    photo: "1626743656249-5d8fa287b941",
    photoBy: "Thai Tong",
    lat: 20.253,
    lng: 105.915,
  },
  {
    name: "Hang Múa",
    city: "ninh-binh",
    type: "nui-rung",
    note: "Leo bậc đá lên ngắm sông và ruộng lúa",
    photo: "1686766219304-5e2fb0df9d2d",
    photoBy: "Fernando Strabuli",
    lat: 20.229,
    lng: 105.935,
  },
  {
    name: "Chùa Bích Động",
    city: "ninh-binh",
    type: "di-tich",
    note: "Chùa cổ dựa vào vách núi đá",
    photo: "1678686780742-a7d4df70ec01",
    photoBy: "Alex Wolfe",
    lat: 20.218,
    lng: 105.916,
  },
  {
    name: "Fansipan",
    city: "sa-pa",
    type: "nui-rung",
    note: "Nóc nhà Đông Dương, lên bằng cáp treo",
    photo: "1732099083114-4fb49a280eec",
    photoBy: "Vivu Vietnam",
    lat: 22.303,
    lng: 103.775,
  },
  {
    name: "Biển Nha Trang",
    city: "nha-trang",
    type: "bien",
    note: "Vịnh biển cong ôm lấy thành phố",
    photo: "1533002832-1721d16b4bb9",
    photoBy: "Huy",
    lat: 12.238,
    lng: 109.197,
  },
  {
    name: "Hòn Chồng",
    city: "nha-trang",
    type: "bien",
    note: "Bãi đá lớn nhô ra biển",
    photo: "1687025846473-9bd391575faa",
    photoBy: "StarUniqu3",
    lat: 12.273,
    lng: 109.206,
  },
  {
    name: "Tháp Bà Ponagar",
    city: "nha-trang",
    type: "di-tich",
    note: "Cụm tháp Chăm xây bằng gạch",
    photo: "1617857995575-d102f16fd3e7",
    photoBy: "CreateTravel.tv",
    lat: 12.265,
    lng: 109.195,
  },
  {
    name: "Bãi Khem",
    city: "phu-quoc",
    type: "bien",
    note: "Cát trắng mịn, nước trong",
    photo: "1732243395944-cb3ff9311091",
    photoBy: "Vivu Vietnam",
    lat: 10.036,
    lng: 104.031,
  },
  {
    name: "Bãi Sao",
    city: "phu-quoc",
    type: "bien",
    note: "Bãi biển cong với hàng dừa",
    photo: "1698809807960-758cf416e96e",
    photoBy: "Vivu Vietnam",
    lat: 10.058,
    lng: 104.037,
  },
  {
    name: "Cầu Hôn",
    city: "phu-quoc",
    type: "bien",
    note: "Chỗ ngắm mặt trời lặn trên biển",
    photo: "1704765707828-285e88d1648b",
    photoBy: "Vivu Vietnam",
    lat: 10.026,
    lng: 104.007,
  },
  {
    name: "Thị trấn Hoàng Hôn",
    city: "phu-quoc",
    type: "pho-cho",
    note: "Dãy nhà nhiều màu nhìn ra biển",
    photo: "1730714103959-5d5a30acf547",
    photoBy: "Vivu Vietnam",
    lat: 10.028,
    lng: 104.01,
  },
  {
    name: "Chợ Bến Thành",
    city: "tp-hcm",
    type: "pho-cho",
    note: "Khu chợ lâu đời ở trung tâm Sài Gòn",
    photo: "1680783307371-749c26e0f5c3",
    photoBy: "l ch",
    lat: 10.7725,
    lng: 106.698,
  },
  {
    name: "Nhà thờ Đức Bà",
    city: "tp-hcm",
    type: "di-tich",
    note: "Nhà thờ gạch đỏ với hai tháp chuông",
    photo: "1586004631071-8be9d3e5aa5c",
    photoBy: "Thái An",
    lat: 10.7798,
    lng: 106.699,
  },
  {
    name: "Bưu điện Thành phố",
    city: "tp-hcm",
    type: "di-tich",
    note: "Toà nhà kiểu Pháp ngay cạnh nhà thờ",
    photo: "1586004551686-d9c4fab26471",
    photoBy: "Thái An",
    lat: 10.78,
    lng: 106.7,
  },
  {
    name: "Ruộng bậc thang Hoàng Su Phì",
    city: "ha-giang",
    type: "nui-rung",
    note: "Lúa chín vàng khoảng tháng 9, tháng 10",
    photo: "1670654534716-91f59fe06a26",
    photoBy: "Minh Triet",
    lat: 22.74,
    lng: 104.68,
  },
  {
    name: "Hẻm Tu Sản",
    city: "ha-giang",
    type: "nui-rung",
    note: "Đi thuyền trên sông Nho Quế giữa hai vách núi",
    photo: "1772013972268-22b8bb3799df",
    photoBy: "Harry Le",
    lat: 23.24,
    lng: 105.4,
  },
  {
    name: "Thác Bản Giốc",
    city: "cao-bang",
    type: "nui-rung",
    note: "Thác nước nhiều tầng ở biên giới phía Bắc",
    photo: "1789482522101-1cb6d18fb4fb",
    photoBy: "Tat Linh Nguyen",
    lat: 22.854,
    lng: 106.724,
  },
  {
    name: "Biển Nhơn Lý",
    city: "quy-nhon",
    type: "bien",
    note: "Làng chài với bãi biển hoang sơ",
    photo: "1722944175475-6bbc2d6812c6",
    photoBy: "Alice Dang",
    lat: 13.89,
    lng: 109.29,
  },
  {
    name: "Chợ nổi Cần Thơ",
    city: "can-tho",
    type: "pho-cho",
    note: "Mua bán ngay trên ghe, nên đi từ sáng sớm",
    photo: "1529271230144-e8c648ef570d",
    photoBy: "Vince Gx",
    lat: 10.005,
    lng: 105.745,
  },
  {
    name: "Động Phong Nha",
    city: "phong-nha",
    type: "nui-rung",
    note: "Đi thuyền vào hang động có sông ngầm",
    photo: "1719461208440-ae18bcc471bb",
    photoBy: "Phạm Mạnh",
    lat: 17.582,
    lng: 106.283,
  },
];

export type Place = (typeof PLACES)[number];
export type City = (typeof CITIES)[number];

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
 * Địa chỉ ảnh trên Unsplash. wide: ảnh tràn hết màn hình, cần nét hơn.
 * next.config.ts chỉ cho phép đúng 2 đuôi này, đổi thì phải đổi cả hai chỗ
 */
export function photoUrl(photo: string, wide = false) {
  return `https://images.unsplash.com/photo-${photo}?w=${wide ? 2400 : 1400}&q=80`;
}

/** Bỏ dấu và viết thường: "Đà Nẵng" → "da nang", để gõ không dấu vẫn tìm ra */
function plain(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replaceAll("đ", "d");
}

const nameOf = (list: { slug: string; name: string }[], slug: string) =>
  list.find((item) => item.slug === slug)?.name ?? "";

export const cityName = (slug: string) => nameOf(CITIES, slug);
export const typeName = (slug: string) => nameOf(PLACE_TYPES, slug);
export const countIn = (city: string) =>
  PLACES.filter((place) => place.city === city).length;

/** Ảnh đại diện của một nơi: lấy địa điểm đầu tiên của nơi đó */
export const coverOf = (city: string) =>
  PLACES.find((place) => place.city === city);

/** Ảnh lớn đầu trang của các nơi này */
export const slidesOf = (cities: string[]) =>
  cities.flatMap((city) => {
    const place = coverOf(city);
    if (!place) return [];
    const area = cityName(city);
    return {
      src: photoUrl(place.photo, true),
      caption: place.name.includes(area)
        ? place.name
        : `${place.name}, ${area}`,
    };
  });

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

/** Mọi từ gõ vào đều phải có trong tên, nơi, loại hoặc mô tả */
export function searchPlaces({ q, city, type }: PlaceFilter) {
  const words = plain(q).split(/\s+/).filter(Boolean);
  return PLACES.filter((place) => {
    if (city && place.city !== city) return false;
    if (type && place.type !== type) return false;
    const text = plain(
      [
        place.name,
        nameOf(CITIES, place.city),
        nameOf(PLACE_TYPES, place.type),
        place.note,
      ].join(" "),
    );
    return words.every((word) => text.includes(word));
  });
}
