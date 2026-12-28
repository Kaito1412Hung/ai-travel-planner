import Image from "next/image";
import Link from "next/link";
import { photoUrl } from "@/lib/places";
import { newTripHref } from "@/lib/trips";

/** Bãi Khem, Phú Quốc */
const PHOTO = "1732243395944-cb3ff9311091";

/** Dải ảnh cuối trang, mời lên lịch trình */
export function PlanBanner() {
  return (
    <section className="relative mt-15 overflow-hidden rounded-3xl bg-ink">
      <Image
        src={photoUrl(PHOTO, true)}
        alt=""
        fill
        sizes="(min-width: 1200px) 1140px, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-ink/90 from-20% to-ink/20 to-75%" />
      <div className="relative px-6 py-15 md:px-13">
        <h2 className="text-3xl text-white">Chọn được chỗ rồi?</h2>
        <p className="mt-2 mb-5 text-[1.06rem] text-white">
          Lên lịch từng ngày rồi gửi cho cả nhóm cùng xem.
        </p>
        <Link href={newTripHref()} className="btn-accent">
          Lên lịch trình
        </Link>
      </div>
    </section>
  );
}
