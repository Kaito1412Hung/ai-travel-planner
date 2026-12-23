import Image from "next/image";
import honBa from "@/images/dao-hon-ba.jpg";
import { SearchBar } from "./SearchBar";

/** Đầu trang: tiêu đề, ảnh lớn, khung tìm kiếm nằm đè lên mép dưới của ảnh */
export function Hero({
  loggedIn,
  destination,
}: {
  loggedIn: boolean;
  destination?: string;
}) {
  return (
    <section>
      <div className="grid items-end gap-4 pt-7 pb-7.5 md:grid-cols-[auto_24rem] md:justify-between md:gap-12">
        <h1 className="text-4xl leading-[1.16] md:text-[clamp(2.4rem,4vw,3.25rem)] md:whitespace-nowrap">
          Cuối tuần này,
          <br />
          cả nhóm mình đi đâu?
        </h1>
        <p className="text-lg md:pb-1.5">
          Chọn nơi đến và số ngày. AI xếp sẵn lịch từng buổi, cả nhóm cùng sửa
          rồi chia tiền.
        </p>
      </div>
      {/* Cao vừa đủ để khung tìm kiếm luôn lọt trong màn hình đầu tiên */}
      <div className="relative h-[clamp(21rem,calc(100svh-23rem),32rem)] overflow-hidden rounded-3xl">
        <Image
          src={honBa}
          alt="Đảo Hòn Bà giữa biển Vũng Tàu"
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 1200px) 1136px, 100vw"
          className="object-cover object-[50%_88%]"
        />
      </div>
      <div
        id="len-lich"
        className="relative -mt-11 scroll-mt-100 px-3 md:px-11"
      >
        {/* key đổi thì React vẽ lại khung tìm kiếm, nhờ vậy ô "Nơi đến" nhận nơi vừa bấm */}
        <SearchBar
          key={destination}
          loggedIn={loggedIn}
          destination={destination}
        />
      </div>
    </section>
  );
}
