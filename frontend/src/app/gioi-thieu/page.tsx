import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PLACES } from "@/lib/places";

export const metadata: Metadata = { title: "Giới thiệu" };

/** Người chụp các ảnh trong src/images. Ảnh địa điểm thì tên nằm sẵn trong PLACES */
const IMAGE_AUTHORS = [
  "Mia Truong",
  "Pete Walls",
  "Cong Long Vu",
  "Toan Le",
  "Chu CHU",
  "bovin wook",
  "Markus Winkler",
  "Moc Diep",
];
const AUTHORS = [
  ...new Set([...IMAGE_AUTHORS, ...PLACES.map(({ photoBy }) => photoBy)]),
].sort((a, b) => a.localeCompare(b, "vi"));

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="container-page">
        <div className="max-w-2xl pt-12 text-lg">
          <h1 className="text-4xl md:text-[2.5rem]">Giới thiệu</h1>
          <p className="mt-5">
            Hung-Booking giúp nhóm bạn chọn chỗ đi chơi ở Việt Nam và xếp lịch
            cho từng ngày.
          </p>
          <p className="mt-3">
            Web đang được xây dựng. Hiện bạn xem được các địa điểm, phần xếp
            lịch trình sẽ có sau.
          </p>
          <Link href="/kham-pha" className="btn-primary mt-6 text-base">
            Khám phá địa điểm
          </Link>
          <h2 id="nguon-anh" className="mt-14 scroll-mt-8 text-[1.75rem]">
            Nguồn ảnh
          </h2>
          <p className="mt-4">
            Ảnh trên web lấy từ{" "}
            <a
              href="https://unsplash.com"
              className="font-medium text-brand underline underline-offset-4"
            >
              Unsplash
            </a>
            . Cảm ơn những người đã chụp:
          </p>
        </div>
        <ul className="mt-5 max-w-4xl columns-2 gap-8 md:columns-4 [&>li]:py-1">
          {AUTHORS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
