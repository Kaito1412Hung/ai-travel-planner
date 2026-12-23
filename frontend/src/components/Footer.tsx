import Link from "next/link";
import { DESTINATIONS } from "@/lib/destinations";
import { getCurrentUser } from "@/lib/session";
import { Logo } from "./Logo";

const LINK = "underline-offset-4 hover:text-white hover:underline";

/** Chân trang: giới thiệu, nơi đến, tài khoản, nguồn ảnh */
export async function Footer() {
  const user = await getCurrentUser();
  return (
    <footer className="mt-24 bg-ink text-white/75">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.8fr_1fr_1fr_1fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-xs">
            Lên lịch trình du lịch Việt Nam cho cả nhóm, có AI xếp lịch giúp.
          </p>
        </div>
        <nav aria-labelledby="footer-places">
          <h2 id="footer-places" className="mb-3 text-base text-white">
            Nơi đến
          </h2>
          <ul className="space-y-2">
            {DESTINATIONS.map(({ slug, name }) => (
              <li key={slug}>
                <Link href={`/?den=${slug}#len-lich`} className={LINK}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-account">
          <h2 id="footer-account" className="mb-3 text-base text-white">
            Tài khoản
          </h2>
          {user ? (
            <p>Đang đăng nhập: {user.name}</p>
          ) : (
            <ul className="space-y-2">
              <li>
                <Link href="/dang-nhap" className={LINK}>
                  Đăng nhập
                </Link>
              </li>
              <li>
                <Link href="/dang-ky" className={LINK}>
                  Đăng ký
                </Link>
              </li>
            </ul>
          )}
        </nav>
        <nav aria-labelledby="footer-project">
          <h2 id="footer-project" className="mb-3 text-base text-white">
            Dự án
          </h2>
          <a
            href="https://github.com/Kaito1412Hung/ai-travel-planner"
            className={LINK}
          >
            Mã nguồn trên GitHub
          </a>
        </nav>
      </div>
      <div className="container-page">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-white/15 py-6 text-sm">
          <p>© 2026 Hung-Booking</p>
          <p>
            Ảnh từ{" "}
            <a
              href="https://unsplash.com"
              className="underline underline-offset-4 hover:text-white"
            >
              Unsplash
            </a>
            : Mia Truong, Pete Walls, Cong Long Vu, Toan Le, Chu CHU, bovin
            wook, Markus Winkler, Moc Diep
          </p>
        </div>
      </div>
    </footer>
  );
}
