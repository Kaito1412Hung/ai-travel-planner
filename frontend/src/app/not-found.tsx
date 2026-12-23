import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import daLat from "@/images/da-lat.jpg";

export default function NotFound() {
  return (
    <main className="container-page flex min-h-svh flex-col pb-8">
      <div className="flex h-19 items-center">
        <Logo />
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6 pt-7 pb-7.5">
        <div>
          <h1 className="text-4xl md:text-[3.25rem]">Lạc đường rồi!</h1>
          <p className="mt-2 text-lg">
            Trang này không có hoặc đã được chuyển đi.
          </p>
        </div>
        <Link href="/" className="btn-primary">
          Về trang chủ
        </Link>
      </div>
      <div className="relative min-h-80 grow overflow-hidden rounded-3xl">
        <Image
          src={daLat}
          alt="Rừng thông Đà Lạt trong sương sớm"
          fill
          loading="eager"
          placeholder="blur"
          sizes="(min-width: 1200px) 1136px, 100vw"
          className="object-cover"
        />
      </div>
    </main>
  );
}
