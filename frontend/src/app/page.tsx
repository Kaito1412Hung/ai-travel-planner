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
import { getCurrentUser } from "@/lib/session";

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const [user, cities] = await Promise.all([getCurrentUser(), getCities()]);
  const { den } = await searchParams; // địa chỉ /?den=da-lat → chọn sẵn Đà Lạt
  const destination = cities.find(({ slug }) => slug === den)?.slug;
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
          {/* key đổi thì React vẽ lại khung này, nhờ vậy ô "Nơi đến" nhận nơi vừa chọn */}
          <SearchBar
            key={destination}
            loggedIn={Boolean(user)}
            destination={destination}
            cities={sortByName(cities)}
          />
        </div>
      </PhotoHero>
      <main className="container-page">
        <PopularCities />
        <SampleTrip startHref={user ? "/#len-lich" : "/dang-ky"} />
        <MustSee />
        <MyTrips loggedIn={Boolean(user)} />
      </main>
      <Footer />
    </>
  );
}
