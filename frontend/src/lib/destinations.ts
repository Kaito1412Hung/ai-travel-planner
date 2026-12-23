import daLat from "@/images/da-lat.jpg";
import daNang from "@/images/da-nang.jpg";
import vungTau from "@/images/vung-tau.jpg";

/** Tạm viết sẵn ở đây. Phần 2 có bảng địa điểm thì lấy từ database */
export const DESTINATIONS = [
  {
    slug: "da-lat",
    name: "Đà Lạt",
    note: "Rừng thông, sương sớm, áo khoác mỏng",
    image: daLat,
    alt: "Rừng thông Đà Lạt trong sương sớm",
  },
  {
    slug: "da-nang",
    name: "Đà Nẵng",
    note: "Sông Hàn, Cầu Rồng, biển Mỹ Khê",
    image: daNang,
    alt: "Cầu Rồng bắc qua sông Hàn",
  },
  {
    slug: "vung-tau",
    name: "Vũng Tàu",
    note: "Chạy xe ven biển lúc trời hồng",
    image: vungTau,
    alt: "Đường ven biển Vũng Tàu lúc hoàng hôn",
  },
];
