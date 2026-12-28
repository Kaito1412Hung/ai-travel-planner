import Link from "next/link";
import { PlaceCard } from "@/components/places/PlaceCard";
import type { PlaceFilter } from "@/lib/places";
import { searchPlaces } from "@/lib/places-api";
import { newTripHref } from "@/lib/trips";
import { ALL_HREF } from "./filter-href";

/** Trang Khám phá khi đang tìm hoặc lọc: lưới kết quả */
export async function Results({
  filter,
  cityName,
}: {
  filter: PlaceFilter;
  cityName?: string;
}) {
  const places = await searchPlaces(filter);
  const { q, city } = filter;
  return (
    <section>
      <div className="mt-10 mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h1 className="text-[1.65rem] wrap-anywhere">
          {places.length} địa điểm{cityName && ` ở ${cityName}`}
          {q && ` cho “${q}”`}
        </h1>
        <div className="flex items-center gap-5">
          <Link
            href="/kham-pha"
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            Bỏ bộ lọc
          </Link>
          {city && (
            <Link href={newTripHref({ den: city })} className="btn-primary">
              Lên lịch đi {cityName}
            </Link>
          )}
        </div>
      </div>
      {places.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {places.map((place, index) => (
            <PlaceCard key={place.slug} place={place} eager={index < 4} />
          ))}
        </ul>
      ) : (
        <div className="py-18 text-center text-lg">
          <p>
            Không tìm thấy địa điểm nào. Thử từ khác hoặc bỏ bớt bộ lọc nhé.
          </p>
          <Link href={ALL_HREF} className="btn-primary mt-5 text-base">
            Xem tất cả địa điểm
          </Link>
        </div>
      )}
    </section>
  );
}
