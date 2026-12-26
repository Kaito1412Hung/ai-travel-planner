import type { Metadata } from "next";
import { Discover } from "@/components/explore/Discover";
import { filterHref } from "@/components/explore/filter-href";
import { Results } from "@/components/explore/Results";
import { SearchPanel } from "@/components/explore/SearchPanel";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PhotoHero } from "@/components/PhotoHero";
import { PLACE_TYPES, slidesOf, sortByName } from "@/lib/places";
import { getCities } from "@/lib/places-api";

export const metadata: Metadata = { title: "Khám phá" };

/** Bộ lọc nằm trên địa chỉ (/kham-pha?noi=da-nang&loai=bien&q=cau) nên gửi link cho bạn bè là thấy y hệt */
export default async function ExplorePage({
  searchParams,
}: PageProps<"/kham-pha">) {
  const [params, cities] = await Promise.all([searchParams, getCities()]);
  const city = cities.find(({ slug }) => slug === params.noi);
  const filter = {
    q: typeof params.q === "string" ? params.q.trim().slice(0, 100) : "",
    city: city?.slug ?? "",
    type: PLACE_TYPES.find(({ slug }) => slug === params.loai)?.slug ?? "",
  };
  const searching = Boolean(
    filter.q || filter.city || filter.type || params.xem === "tat-ca",
  );
  const slides = searching
    ? slidesOf(cities, [filter.city || "ha-long"])
    : slidesOf(cities, ["ha-long", "phu-quoc", "ninh-binh"]);
  // key đổi thì React vẽ lại, nhờ vậy ô tìm và ảnh luôn khớp với địa chỉ
  const key = searching ? filterHref(filter) : "discover";

  return (
    <>
      <Header overlay />
      <PhotoHero key={`hero-${key}`} slides={slides} compact={searching}>
        {!searching && (
          <div className="mb-7.5 text-center text-white">
            <h1 className="text-4xl text-white text-shadow-lg md:text-[2.9rem]">
              Việt Nam mình đi đâu cũng đẹp
            </h1>
            <p className="mt-1.5 text-lg text-shadow-md">
              Tìm chỗ chơi cho chuyến đi sắp tới của nhóm bạn
            </p>
          </div>
        )}
        <SearchPanel
          filter={filter}
          cities={sortByName(cities)}
          types={PLACE_TYPES}
        />
      </PhotoHero>
      <main className="container-page">
        {searching ? (
          <Results filter={filter} cityName={city?.name} />
        ) : (
          <Discover />
        )}
      </main>
      <Footer />
    </>
  );
}
