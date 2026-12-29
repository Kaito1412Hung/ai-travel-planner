import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MyTrips } from "@/components/home/MyTrips";
import { SampleTrip } from "@/components/home/SampleTrip";
import { SearchBar } from "@/components/home/SearchBar";
import { PhotoHero } from "@/components/PhotoHero";
import { MustSee } from "@/components/places/MustSee";
import { PopularCities } from "@/components/places/PopularCities";
import { slidesOf, sortByName } from "@/lib/places";
import { getCities } from "@/lib/places-api";
import { getCurrentUser, openedDirectly } from "@/lib/session";

export default async function HomePage() {
  // Admin mở web thì vào thẳng Dashboard. Bấm logo, menu, "Xem trang web" thì vẫn xem được trang chủ
  if ((await openedDirectly()) && (await getCurrentUser())?.role === "admin")
    redirect("/quan-ly");
  const cities = await getCities();
  return (
    <>
      <Header overlay />
      <PhotoHero
        slides={slidesOf(cities, ["phu-quoc", "ha-long", "ninh-binh"])}
      >
        <div className="mb-7.5 text-center text-white">
          <h1 className="text-4xl text-white text-shadow-lg md:text-[2.9rem]">
            Cuối tuần này, cả nhóm mình đi đâu?
          </h1>
          <p className="mt-1.5 text-lg text-shadow-md">
            Chọn nơi đến và số ngày, AI xếp sẵn lịch cho cả nhóm cùng sửa
          </p>
        </div>
        <div id="len-lich" className="scroll-mt-100">
          <SearchBar cities={sortByName(cities)} />
        </div>
      </PhotoHero>
      <main className="container-page">
        <PopularCities />
        <SampleTrip />
        <MustSee />
        <MyTrips />
      </main>
      <Footer />
    </>
  );
}
