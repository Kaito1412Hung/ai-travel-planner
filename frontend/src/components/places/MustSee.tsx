import { Carousel } from "@/components/Carousel";
import { SectionTitle } from "@/components/SectionTitle";
import { MUST_SEE, pickPlaces } from "@/lib/places";
import { PlaceCard } from "./PlaceCard";

/** Hàng thẻ những địa điểm tiêu biểu, dùng ở trang chủ và trang Khám phá */
export function MustSee() {
  return (
    <section>
      <SectionTitle title="Những nơi nên đi một lần" />
      <Carousel label="Những nơi nên đi một lần" perView={4} arrowTop="5.6rem">
        {pickPlaces(MUST_SEE).map((place) => (
          <PlaceCard key={place.name} place={place} />
        ))}
      </Carousel>
    </section>
  );
}
