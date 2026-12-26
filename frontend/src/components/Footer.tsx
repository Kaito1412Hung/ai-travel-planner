import Link from "next/link";
import { REGIONS } from "@/lib/places";
import { getCitiesOrNone } from "@/lib/places-api";
import { getCurrentUser } from "@/lib/session";
import { Logo } from "./Logo";

/** Chân trang: điểm đến theo từng miền, link của web, dòng cuối là bản quyền */
export async function Footer() {
  const [user, cities] = await Promise.all([
    getCurrentUser(),
    getCitiesOrNone(),
  ]);
  const columns = [
    ...REGIONS.map((region) => ({
      title: region,
      links: cities
        .filter((city) => city.region === region)
        .slice(0, 5)
        .map(({ slug, name }) => ({
          href: `/kham-pha?noi=${slug}`,
          label: name,
        })),
    })),
    {
      title: "Hung-Booking",
      links: [
        { href: "/gioi-thieu", label: "Giới thiệu" },
        { href: "/#len-lich", label: "Lên lịch trình" },
        ...(user
          ? []
          : [
              { href: "/dang-nhap", label: "Đăng nhập" },
              { href: "/dang-ky", label: "Đăng ký" },
            ]),
      ],
    },
  ];

  return (
    <footer className="mt-18 border-t border-line bg-field text-[0.95rem]">
      <div className="container-page">
        <div className="grid gap-9 pt-12.5 pb-9.5 md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-72">
              Lên lịch trình du lịch Việt Nam cho cả nhóm.
            </p>
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-3.5 text-[0.95rem]">{title}</h2>
              <ul className="space-y-2">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="hover:text-brand">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-line py-5.5 text-sm">
          <p>© 2026 Hung-Booking</p>
          <div className="flex gap-6.5">
            <Link href="/gioi-thieu#nguon-anh" className="hover:text-brand">
              Nguồn ảnh
            </Link>
            <a
              href="https://github.com/Kaito1412Hung/ai-travel-planner"
              className="hover:text-brand"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
