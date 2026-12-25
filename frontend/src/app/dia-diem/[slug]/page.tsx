import { Navigation } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MorePlaces } from "@/components/place/MorePlaces";
import { PlaceFacts } from "@/components/place/PlaceFacts";
import { PlaceHero } from "@/components/place/PlaceHero";
import { PlaceMap } from "@/components/place/PlaceMap";
import { cityName, findPlace, fullName, photoUrl } from "@/lib/places";

/** Tên trên tab trình duyệt, ảnh và mô tả khi dán link vào Zalo, Facebook */
export async function generateMetadata({
  params,
}: PageProps<"/dia-diem/[slug]">): Promise<Metadata> {
  const place = findPlace((await params).slug);
  if (!place) return { title: "Không tìm thấy" };
  return {
    title: fullName(place),
    description: place.about[0],
    openGraph: { images: photoUrl(place.photo) },
  };
}

/** Trang chi tiết một địa điểm: /dia-diem/cau-rong */
export default async function PlacePage({
  params,
}: PageProps<"/dia-diem/[slug]">) {
  const place = findPlace((await params).slug);
  if (!place) notFound();
  const city = cityName(place.city);

  return (
    <>
      <Header overlay />
      <PlaceHero place={place} />
      <main className="container-page">
        <PlaceFacts place={place} />
        <div className="grid items-start gap-14 pt-13.5 md:grid-cols-2">
          <section>
            <h2 className="text-[1.65rem]">Có gì ở đây?</h2>
            {place.about.map((text) => (
              <p key={text} className="mt-3.5 text-[1.03rem]">
                {text}
              </p>
            ))}
            {place.ticket !== "Miễn phí" && (
              <p className="mt-5 text-sm">
                Giá vé xem tháng 12/2026, bạn hỏi lại trước khi đi nhé.
              </p>
            )}
          </section>
          <section aria-label="Vị trí">
            <PlaceMap place={place} />
            <div className="mt-3.5 flex items-center justify-between gap-5">
              <span>
                {place.area.includes(city)
                  ? place.area
                  : `${place.area}, ${city}`}
              </span>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullName(place))}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-semibold whitespace-nowrap text-brand underline-offset-4 hover:underline"
              >
                <Navigation size={18} aria-hidden />
                Chỉ đường
              </a>
            </div>
          </section>
        </div>
        <MorePlaces place={place} />
      </main>
      <Footer />
    </>
  );
}
