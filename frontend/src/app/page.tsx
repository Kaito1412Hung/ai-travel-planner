import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Destinations } from "@/components/home/Destinations";
import { Hero } from "@/components/home/Hero";
import { SampleTrip } from "@/components/home/SampleTrip";
import { DESTINATIONS } from "@/lib/destinations";
import { getCurrentUser } from "@/lib/session";

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const user = await getCurrentUser();
  const { den } = await searchParams; // địa chỉ /?den=da-lat → chọn sẵn Đà Lạt
  const destination = DESTINATIONS.find(({ slug }) => slug === den)?.slug;
  return (
    <>
      <Header />
      <main className="container-page">
        <Hero loggedIn={Boolean(user)} destination={destination} />
        <Destinations />
        <SampleTrip startHref={user ? "/#len-lich" : "/dang-ky"} />
      </main>
      <Footer />
    </>
  );
}
