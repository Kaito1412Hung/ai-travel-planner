import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/Carousel";
import { SectionTitle } from "@/components/SectionTitle";
import { TripCard } from "@/components/trip/TripCard";
import { photoUrl } from "@/lib/places";
import { getCurrentUser, getMyTrips } from "@/lib/session";
import { newTripHref } from "@/lib/trips";

/** Tràng An, Ninh Bình */
const PHOTO = "1626743656249-5d8fa287b941";

/** Mục "Chuyến đi của tôi" ở trang chủ, bấm trên menu thì trang trượt xuống đây */
export async function MyTrips() {
  const user = await getCurrentUser();
  const trips = user ? await getMyTrips() : [];
  if (trips.length > 0)
    return (
      <section id="chuyen-di" className="scroll-mt-26">
        <SectionTitle
          title="Chuyến đi của tôi"
          link={{ href: newTripHref(), label: "Tạo chuyến đi" }}
        />
        <Carousel label="Chuyến đi của tôi" perView={3}>
          {trips.map((trip) => (
            <li key={trip.id}>
              <TripCard trip={trip} />
            </li>
          ))}
        </Carousel>
      </section>
    );

  return (
    <section id="chuyen-di" className="scroll-mt-26">
      <SectionTitle title="Chuyến đi của tôi" />
      <div className="grid overflow-hidden rounded-2xl border border-line md:grid-cols-2">
        <div className="relative min-h-80">
          <Image
            src={photoUrl(PHOTO)}
            alt=""
            fill
            sizes="(min-width: 768px) 570px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="self-center px-8 py-10 md:px-12">
          {user ? (
            <>
              <h3 className="text-2xl">Bạn chưa có chuyến đi nào</h3>
              <p className="mt-2 mb-6">
                Chọn nơi đến, ngày đi, mấy người. Chuyến của bạn sẽ nằm ở đây.
              </p>
              <Link href={newTripHref()} className="btn-accent">
                Tạo chuyến đầu tiên
              </Link>
            </>
          ) : (
            <>
              <h3 className="text-2xl">Cất mọi chuyến đi ở một chỗ</h3>
              <p className="mt-2 mb-6">
                Tạo tài khoản để lưu lịch trình và rủ cả nhóm cùng sửa.
              </p>
              <Link href="/dang-ky" className="btn-accent">
                Đăng ký miễn phí
              </Link>
              <p className="mt-4">
                Đã có tài khoản?{" "}
                <Link
                  href="/dang-nhap"
                  className="font-semibold text-brand hover:underline"
                >
                  Đăng nhập
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
