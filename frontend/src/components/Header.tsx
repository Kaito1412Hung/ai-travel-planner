import { LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { REGIONS } from "@/lib/places";
import { getCitiesOrNone } from "@/lib/places-api";
import { getCurrentUser } from "@/lib/session";
import { Avatar } from "./Avatar";
import { DestinationMenu } from "./DestinationMenu";
import { HeaderBar } from "./HeaderBar";
import { Logo } from "./Logo";
import { LogoutButton } from "./LogoutButton";
import { NavLink } from "./NavLink";

/** Thanh menu. overlay: đặt trong suốt trên ảnh lớn đầu trang */
export async function Header({ overlay = false }: { overlay?: boolean }) {
  const [user, cities] = await Promise.all([
    getCurrentUser(),
    getCitiesOrNone(),
  ]);
  // Mỗi miền chỉ hiện mấy nơi đứng đầu danh sách, còn lại nằm ở trang Khám phá
  const menu = REGIONS.map((name) => ({
    name,
    cities: cities
      .filter((city) => city.region === name)
      .slice(0, 8)
      .map((city) => ({ slug: city.slug, name: city.name })),
  }));
  return (
    <HeaderBar overlay={overlay}>
      <div className="container-page flex h-19 items-center gap-3 md:gap-6">
        <Logo />
        <nav
          className="mr-auto hidden items-center gap-1 md:flex"
          aria-label="Menu chính"
        >
          <NavLink href="/kham-pha">Khám phá</NavLink>
          <DestinationMenu regions={menu} />
          <NavLink href="/#len-lich">Lên lịch trình</NavLink>
          <NavLink href="/#chuyen-di">Chuyến đi của tôi</NavLink>
        </nav>
        {user ? (
          <div className="ml-auto flex min-w-0 items-center gap-2">
            {user.role === "admin" && (
              <Link
                href="/quan-ly"
                className="flex items-center gap-2 rounded-full border border-line px-4 py-2 font-medium transition-colors hover:bg-brand-soft group-data-clear/header:border-white/50 group-data-clear/header:hover:bg-white/15"
              >
                <LayoutDashboard size={18} aria-hidden />
                Dashboard
              </Link>
            )}
            {/* Bình thường chỉ thấy avatar, chạm chuột (hoặc Tab tới) thì tên trượt ra */}
            <Link
              href="/ho-so"
              aria-label={`Hồ sơ của ${user.name}`}
              className="group/me flex min-w-0 items-center rounded-full p-1 transition-colors hover:bg-brand-soft group-data-clear/header:hover:bg-white/15"
            >
              <Avatar name={user.name} url={user.avatarUrl} />
              <span className="max-w-0 truncate font-medium opacity-0 transition-all duration-300 group-hover/me:max-w-48 group-hover/me:pr-3 group-hover/me:pl-2 group-hover/me:opacity-100 group-focus-visible/me:max-w-48 group-focus-visible/me:pr-3 group-focus-visible/me:pl-2 group-focus-visible/me:opacity-100">
                {user.name}
              </span>
            </Link>
            <LogoutButton />
          </div>
        ) : (
          <nav
            className="ml-auto flex items-center gap-2"
            aria-label="Tài khoản"
          >
            <NavLink href="/dang-nhap">Đăng nhập</NavLink>
            <Link href="/dang-ky" className="btn-primary whitespace-nowrap">
              Đăng ký
            </Link>
          </nav>
        )}
      </div>
    </HeaderBar>
  );
}
