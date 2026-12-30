import Image from "next/image";
import { photoUrl } from "@/lib/places";

/** Ảnh bìa phía sau ảnh đại diện: hồ Tuyền Lâm, Đà Lạt. Khung bao ngoài phải có relative và chiều cao */
export function Cover({ sizes }: { sizes: string }) {
  return (
    <Image
      src={photoUrl("1556161650-55f8bf3b5609")}
      alt=""
      fill
      preload
      sizes={sizes}
      className="object-cover"
    />
  );
}
