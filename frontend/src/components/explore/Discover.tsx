import { Carousel } from "@/components/Carousel";
import { MustSee } from "@/components/places/MustSee";
import { PhotoTile } from "@/components/places/PhotoTile";
import { PlaceCard } from "@/components/places/PlaceCard";
import { PlanBanner } from "@/components/places/PlanBanner";
import { PopularCities } from "@/components/places/PopularCities";
import { SectionTitle } from "@/components/SectionTitle";
import {
  BEACHES,
  CITIES,
  cityName,
  PLACES,
  pickPlaces,
  placeHref,
  placesInRegion,
  REGIONS,
} from "@/lib/places";
import { ALL_HREF } from "./filter-href";
import { RegionTabs } from "./RegionTabs";

/** Trang Khám phá khi chưa lọc gì: nhiều mục để lướt xem */
export function Discover() {
  return (
    <>
      <PopularCities />
      <MustSee />

      <section>
        <SectionTitle
          title="Đi biển"
          note="Nước trong, cát trắng, hoàng hôn trên biển"
          link={{ href: "/kham-pha?loai=bien", label: "Xem tất cả" }}
        />
        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_1fr] md:grid-rows-[12.8rem_12.8rem]">
          {pickPlaces(BEACHES).map((place, index) => (
            <PhotoTile
              key={place.name}
              href={placeHref(place)}
              photo={place.photo}
              title={place.name}
              note={cityName(place.city)}
              big={index === 0}
              className={`min-h-50 ${index === 0 ? "md:row-span-2" : ""}`}
            />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle
          title="Khám phá theo miền"
          note={`${CITIES.length} điểm đến, đủ 34 tỉnh, thành phố`}
          link={{ href: ALL_HREF, label: `Xem hết ${PLACES.length} địa điểm` }}
        />
        <RegionTabs
          start="Miền Trung"
          regions={REGIONS.map((name) => ({
            name,
            content: (
              <Carousel label={name} perView={4} arrowTop="5.6rem">
                {placesInRegion(name)
                  .slice(0, 12)
                  .map((place) => (
                    <PlaceCard key={place.name} place={place} />
                  ))}
              </Carousel>
            ),
          }))}
        />
      </section>

      <PlanBanner />
    </>
  );
}
