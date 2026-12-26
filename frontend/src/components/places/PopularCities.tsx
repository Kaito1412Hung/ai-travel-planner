import { Carousel } from "@/components/Carousel";
import { SectionTitle } from "@/components/SectionTitle";
import { pickBySlug, POPULAR_CITIES } from "@/lib/places";
import { getCities } from "@/lib/places-api";
import { ALL_HREF } from "@/components/explore/filter-href";
import { PhotoTile } from "./PhotoTile";

/** Hàng ô ảnh dọc các điểm đến nổi bật, dùng ở trang chủ và trang Khám phá */
export async function PopularCities() {
  const cities = await getCities();
  return (
    <section>
      <SectionTitle
        title="Điểm đến nổi bật"
        link={{ href: ALL_HREF, label: "Xem tất cả địa điểm" }}
      />
      <Carousel label="Điểm đến nổi bật" perView={6}>
        {pickBySlug(cities, POPULAR_CITIES).map((city) => (
          <li key={city.slug}>
            <PhotoTile
              href={`/kham-pha?noi=${city.slug}`}
              photo={city.coverPhoto}
              title={city.name}
              note={`${city.placeCount} địa điểm`}
              className="h-67"
            />
          </li>
        ))}
      </Carousel>
    </section>
  );
}
