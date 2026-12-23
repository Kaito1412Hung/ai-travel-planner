import Image from "next/image";
import { cityName, type Place, photoUrl, typeName } from "@/lib/places";
import { LikeButton } from "./LikeButton";

/** Thẻ một địa điểm. eager: tải ảnh ngay, dành cho hàng đầu trang */
export function PlaceCard({
  place,
  eager = false,
}: {
  place: Place;
  eager?: boolean;
}) {
  return (
    <li className="relative overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative h-45 bg-brand-soft">
        <Image
          src={photoUrl(place.photo)}
          alt={place.name}
          title={`Ảnh: ${place.photoBy} / Unsplash`}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 768px) 400px, 100vw"
          className="object-cover"
        />
      </div>
      <LikeButton place={place.name} />
      <div className="px-4 pt-3 pb-4">
        <p className="text-sm">
          {typeName(place.type)} · {cityName(place.city)}
        </p>
        <h3 className="mt-0.5 text-[1.03rem]">{place.name}</h3>
        <p className="mt-1 text-[0.9rem] leading-normal">{place.note}</p>
      </div>
    </li>
  );
}
