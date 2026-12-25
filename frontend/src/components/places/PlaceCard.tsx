import Image from "next/image";
import Link from "next/link";
import {
  cityName,
  type Place,
  photoUrl,
  placeHref,
  typeName,
} from "@/lib/places";
import { LikeButton } from "./LikeButton";

/** Thẻ một địa điểm, bấm đâu trên thẻ cũng mở trang chi tiết. eager: tải ảnh ngay, dành cho hàng đầu trang */
export function PlaceCard({
  place,
  eager = false,
}: {
  place: Place;
  eager?: boolean;
}) {
  return (
    <li className="group relative overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative h-45 overflow-hidden bg-brand-soft">
        <Image
          src={photoUrl(place.photo)}
          alt={place.name}
          title={`Ảnh: ${place.photoBy} / Unsplash`}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 768px) 400px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="px-4 pt-3 pb-4">
        <p className="text-sm">
          {typeName(place.type)} · {cityName(place.city)}
        </p>
        <h3 className="mt-0.5 text-[1.03rem]">
          {/* after: kéo vùng bấm của link ra phủ hết thẻ */}
          <Link
            href={placeHref(place)}
            className="group-hover:text-brand after:absolute after:inset-0"
          >
            {place.name}
          </Link>
        </h3>
        <p className="mt-1 text-[0.9rem] leading-normal">{place.note}</p>
      </div>
      {/* Nút tim đứng sau link nên nằm trên vùng bấm của thẻ */}
      <div className="absolute top-2.5 right-2.5">
        <LikeButton place={place.name} />
      </div>
    </li>
  );
}
