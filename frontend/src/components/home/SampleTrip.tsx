import Image from "next/image";
import Link from "next/link";
import baiSau from "@/images/bai-sau.jpg";
import bunCha from "@/images/bun-cha.jpg";
import hoangHon from "@/images/hoang-hon.jpg";

const STOPS = [
  { time: "Sáng", title: "Tắm biển Bãi Sau", image: baiSau },
  { time: "Trưa", title: "Ăn bún chả", image: bunCha },
  { time: "Chiều", title: "Ngắm hoàng hôn trên bãi", image: hoangHon },
];

/** Khoe trước một ngày đi chơi trông như thế nào. startHref: nút bấm dẫn đi đâu */
export function SampleTrip({ startHref }: { startHref: string }) {
  return (
    <section className="mt-16 grid items-center gap-9 rounded-3xl bg-brand-soft p-6 md:mt-24 md:grid-cols-[1fr_1.3fr] md:gap-16 md:p-14">
      <div>
        <h2 className="text-3xl leading-tight md:text-[2.1rem]">
          Mở ra là có lịch, khỏi bàn tới bàn lui
        </h2>
        <p className="mt-3.5 mb-6.5">
          Ví dụ một ngày ở Vũng Tàu. Ai không thích chỗ nào thì đổi, cả nhóm
          thấy ngay.
        </p>
        <Link href={startHref} className="btn-primary">
          Tạo chuyến đi
        </Link>
      </div>
      <ol className="space-y-3">
        {STOPS.map(({ time, title, image }) => (
          <li
            key={time}
            className="flex items-center gap-4.5 rounded-2xl bg-white p-3"
          >
            <Image
              src={image}
              alt=""
              placeholder="blur"
              sizes="104px"
              className="h-17 w-23 shrink-0 rounded-lg object-cover"
            />
            <span className="w-12 shrink-0">{time}</span>
            <span className="font-semibold text-ink">{title}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
