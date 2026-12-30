import { Navigation } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MorePlaces } from "@/components/place/MorePlaces";
import { PlaceFacts } from "@/components/place/PlaceFacts";
import { PlaceHero } from "@/components/place/PlaceHero";
import { PlaceMap } from "@/components/place/PlaceMap";
import { fullName, isAllDay, photoUrl } from "@/lib/places";
import { findPlace } from "@/lib/places-api";

/** Tên trên tab trình duyệt, ảnh và mô tả khi dán link vào Zalo, Facebook */
export async function generateMetadata({
  params,
}: PageProps<"/dia-diem/[slug]">): Promise<Metadata> {
  const place = await findPlace((await params).slug);
  if (!place) return { title: "Không tìm thấy" };
  return {
    title: fullName(place.name, place.cityName),
    description: place.about[0],
    openGraph: { images: photoUrl(place.photo) },
  };
}

/** Trang chi tiết một địa điểm: /dia-diem/cau-rong */
export default async function PlacePage({
  params,
}: PageProps<"/dia-diem/[slug]">) {
  const place = await findPlace((await params).slug);
  if (!place) notFound();
  const { cityName } = place;
  const where = place.address || place.area;
  const hasHours = Boolean(place.opens) && !isAllDay(place);
  const paid = place.ticket !== "Miễn phí";
  const mayChange =
    paid && hasHours
      ? "Giá vé và giờ mở cửa"
      : paid
        ? "Giá vé"
        : hasHours && "Giờ mở cửa";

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
            {mayChange && (
              <p className="mt-5 text-sm">
                {mayChange} có thể đã đổi, bạn hỏi lại trước khi đi nhé.
              </p>
            )}
          </section>
          <section aria-label="Vị trí">
            <PlaceMap place={place} />
            <div className="mt-3.5 flex items-center justify-between gap-5">
              <span>
                {where.includes(cityName) ? where : `${where}, ${cityName}`}
              </span>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullName(place.name, cityName))}`}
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
