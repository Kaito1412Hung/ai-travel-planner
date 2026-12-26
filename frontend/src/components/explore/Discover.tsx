import { Carousel } from "@/components/Carousel";
import { MustSee } from "@/components/places/MustSee";
import { PhotoTile } from "@/components/places/PhotoTile";
import { PlaceCard } from "@/components/places/PlaceCard";
import { PlanBanner } from "@/components/places/PlanBanner";
import { PopularCities } from "@/components/places/PopularCities";
import { SectionTitle } from "@/components/SectionTitle";
import {
  BEACHES,
  mixCities,
  pickBySlug,
  placeHref,
  REGIONS,
} from "@/lib/places";
import { getCities, getPlaces } from "@/lib/places-api";
import { ALL_HREF } from "./filter-href";
import { RegionTabs } from "./RegionTabs";

/** Trang Khám phá khi chưa lọc gì: nhiều mục để lướt xem */
export async function Discover() {
  const [cities, places] = await Promise.all([getCities(), getPlaces()]);
  const provinces = new Set(cities.map(({ province }) => province)).size;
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
          {pickBySlug(places, BEACHES).map((place, index) => (
            <PhotoTile
              key={place.slug}
              href={placeHref(place)}
              photo={place.photo}
              title={place.name}
              note={place.cityName}
              big={index === 0}
              className={`min-h-50 ${index === 0 ? "md:row-span-2" : ""}`}
            />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle
          title="Khám phá theo miền"
          note={`${cities.length} điểm đến ở ${provinces} tỉnh, thành phố`}
          link={{ href: ALL_HREF, label: `Xem hết ${places.length} địa điểm` }}
        />
        <RegionTabs
          start="Miền Trung"
          regions={REGIONS.map((name) => ({
            name,
            content: (
              <Carousel label={name} perView={4} arrowTop="5.6rem">
                {mixCities(
                  places,
                  cities.filter(({ region }) => region === name),
                )
                  .slice(0, 12)
                  .map((place) => (
                    <PlaceCard key={place.slug} place={place} />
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
