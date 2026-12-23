import Link from "next/link";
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
  countIn,
  PLACES,
  pickPlaces,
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
              href={`/kham-pha?noi=${place.city}&loai=bien`}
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
        <SectionTitle title="Khám phá theo miền" />
        <RegionTabs
          start="Miền Trung"
          regions={REGIONS.map((name) => ({
            name,
            content: (
              <Carousel label={name} perView={4} arrowTop="5.6rem">
                {placesInRegion(name).map((place) => (
                  <PlaceCard key={place.name} place={place} />
                ))}
              </Carousel>
            ),
          }))}
        />
      </section>

      <PlanBanner />

      <section>
        <SectionTitle title="Tất cả điểm đến" />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-6">
          {CITIES.map(({ slug, name }) => (
            <li key={slug}>
              <Link
                href={`/kham-pha?noi=${slug}`}
                className="block rounded-xl border border-line px-4 py-2.5 hover:border-brand"
              >
                <span className="block font-medium text-ink">{name}</span>
                <span className="text-sm">{countIn(slug)} địa điểm</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={ALL_HREF}
              className="block rounded-xl border border-brand-soft bg-brand-soft px-4 py-2.5 text-brand hover:border-brand"
            >
              <span className="block font-medium">Xem hết</span>
              <span className="text-sm">{PLACES.length} địa điểm</span>
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
