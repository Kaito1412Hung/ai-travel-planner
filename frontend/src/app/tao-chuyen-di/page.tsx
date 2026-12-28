import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TripForm } from "@/components/trip/TripForm";
import { sortByName } from "@/lib/places";
import { getCities } from "@/lib/places-api";
import { getCurrentUser } from "@/lib/session";
import { MAX_DAYS, MAX_PEOPLE, newTripHref, today } from "@/lib/trips";

export const metadata: Metadata = { title: "Tạo chuyến đi" };

/** Số trên địa chỉ, gõ bậy hoặc quá giới hạn thì bỏ qua */
function parseCount(value: unknown, max: number) {
  const count = Number(value);
  return Number.isInteger(count) && count >= 1 && count <= max
    ? count
    : undefined;
}

/** Chọn sẵn từ trang trước: /tao-chuyen-di?den=da-nang&ngay=3&nguoi=4 */
export default async function NewTripPage({
  searchParams,
}: PageProps<"/tao-chuyen-di">) {
  const [user, cities, { den, ngay, nguoi }] = await Promise.all([
    getCurrentUser(),
    getCities(),
    searchParams,
  ]);
  const city = cities.find(({ slug }) => slug === den)?.slug;
  const days = parseCount(ngay, MAX_DAYS);
  const people = parseCount(nguoi, MAX_PEOPLE);

  // Chuyến phải có chủ. Đăng ký xong quay lại đây, những gì đã chọn vẫn còn
  if (!user) {
    const back = newTripHref({
      den: city,
      ngay: days?.toString(),
      nguoi: people?.toString(),
    });
    redirect(`/dang-ky?tiep=${encodeURIComponent(back)}`);
  }

  return (
    <>
      <Header />
      <main className="-mb-18 bg-field pt-10 pb-20">
        <div className="container-page">
          <h1 className="text-3xl">Tạo chuyến đi</h1>
          <TripForm
            cities={sortByName(cities).map(({ slug, name, coverPhoto }) => ({
              slug,
              name,
              coverPhoto,
            }))}
            today={today()}
            chosen={{ city, days, people: people ?? 2 }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
