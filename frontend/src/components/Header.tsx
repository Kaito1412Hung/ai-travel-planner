import Link from "next/link";
import { CITIES, REGIONS } from "@/lib/places";
import { getCurrentUser } from "@/lib/session";
import { Avatar } from "./Avatar";
import { DestinationMenu } from "./DestinationMenu";
import { HeaderBar } from "./HeaderBar";
import { Logo } from "./Logo";
import { LogoutButton } from "./LogoutButton";
import { NavLink } from "./NavLink";

const MENU = REGIONS.map((name) => ({
  name,
  cities: CITIES.filter((city) => city.region === name).map((city) => ({
    slug: city.slug,
    name: city.name,
  })),
}));

/** Thanh menu. overlay: đặt trong suốt trên ảnh lớn đầu trang */
export async function Header({ overlay = false }: { overlay?: boolean }) {
  const user = await getCurrentUser();
  return (
    <HeaderBar overlay={overlay}>
      <div className="container-page flex h-19 items-center gap-3 md:gap-6">
        <Logo />
        <nav
          className="mr-auto hidden items-center gap-1 md:flex"
          aria-label="Menu chính"
        >
          <NavLink href="/kham-pha">Khám phá</NavLink>
          <DestinationMenu regions={MENU} />
          <NavLink href="/#len-lich">Lên lịch trình</NavLink>
        </nav>
        {user ? (
          <div className="ml-auto flex min-w-0 items-center gap-2">
            <Avatar name={user.name} />
            <span className="hidden max-w-48 truncate font-medium sm:block">
              {user.name}
            </span>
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
