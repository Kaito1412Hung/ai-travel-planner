import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LikeButton } from "@/components/places/LikeButton";
import { cityName, type Place, photoUrl } from "@/lib/places";
import { ShareButton } from "./ShareButton";

/** Đầu trang chi tiết: ảnh tràn ngang, đường dẫn, tên địa điểm, nút tim và chia sẻ */
export function PlaceHero({ place }: { place: Place }) {
  return (
    <section className="relative flex min-h-140 items-end bg-ink text-white">
      <Image
        src={photoUrl(place.photo, true)}
        alt={place.name}
        title={`Ảnh: ${place.photoBy} / Unsplash`}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {/* Tối ở trên cho menu, tối ở dưới cho tên địa điểm */}
      <div className="absolute inset-0 bg-linear-to-b from-ink/70 via-ink/10 via-40% to-ink/80" />
      <div className="container-page relative flex flex-wrap items-end justify-between gap-6 pt-29 pb-25">
        <div>
          <nav
            aria-label="Đường dẫn"
            className="flex items-center gap-1.5 text-[0.95rem]"
          >
            <Link href="/kham-pha" className="hover:underline">
              Khám phá
            </Link>
            <ChevronRight size={16} aria-hidden />
            <Link
              href={`/kham-pha?noi=${place.city}`}
              className="hover:underline"
            >
              {cityName(place.city)}
            </Link>
          </nav>
          <h1 className="mt-1.5 text-4xl text-white text-shadow-lg md:text-[3.1rem]">
            {place.name}
          </h1>
          <p className="mt-1.5 text-lg text-shadow-md">{place.note}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <ShareButton />
          <LikeButton place={place.name} className="size-12 bg-white" />
        </div>
      </div>
    </section>
  );
}
