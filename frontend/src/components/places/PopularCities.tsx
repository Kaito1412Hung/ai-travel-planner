import { Carousel } from "@/components/Carousel";
import { SectionTitle } from "@/components/SectionTitle";
import { cityName, countIn, coverOf, POPULAR_CITIES } from "@/lib/places";
import { ALL_HREF } from "@/components/explore/filter-href";
import { PhotoTile } from "./PhotoTile";

/** Hàng ô ảnh dọc các điểm đến nổi bật, dùng ở trang chủ và trang Khám phá */
export function PopularCities() {
  return (
    <section>
      <SectionTitle
        title="Điểm đến nổi bật"
        link={{ href: ALL_HREF, label: "Xem tất cả địa điểm" }}
      />
      <Carousel label="Điểm đến nổi bật" perView={6}>
        {POPULAR_CITIES.map((slug) => (
          <li key={slug}>
            <PhotoTile
              href={`/kham-pha?noi=${slug}`}
              photo={coverOf(slug)?.photo ?? ""}
              title={cityName(slug)}
              note={`${countIn(slug)} địa điểm`}
              className="h-67"
            />
          </li>
        ))}
      </Carousel>
    </section>
  );
}
