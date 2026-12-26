import { Carousel } from "@/components/Carousel";
import { SectionTitle } from "@/components/SectionTitle";
import { MUST_SEE, pickBySlug } from "@/lib/places";
import { getPlaces } from "@/lib/places-api";
import { PlaceCard } from "./PlaceCard";

/** Hàng thẻ những địa điểm tiêu biểu, dùng ở trang chủ và trang Khám phá */
export async function MustSee() {
  const places = await getPlaces();
  return (
    <section>
      <SectionTitle title="Những nơi nên đi một lần" />
      <Carousel label="Những nơi nên đi một lần" perView={4} arrowTop="5.6rem">
        {pickBySlug(places, MUST_SEE).map((place) => (
          <PlaceCard key={place.slug} place={place} />
        ))}
      </Carousel>
    </section>
  );
}
