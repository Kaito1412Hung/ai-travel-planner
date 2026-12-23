import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import { Avatar } from "./Avatar";
import { Logo } from "./Logo";
import { LogoutButton } from "./LogoutButton";

/** Thanh menu. Chưa đăng nhập → 2 nút, đã đăng nhập → tên và nút đăng xuất */
export async function Header() {
  const user = await getCurrentUser();
  return (
    <header className="container-page flex h-19 items-center justify-between gap-3">
      <Logo />
      {user ? (
        <div className="flex min-w-0 items-center gap-2">
          <Avatar name={user.name} />
          <span className="hidden max-w-48 truncate font-medium text-ink sm:block">
            {user.name}
          </span>
          <LogoutButton />
        </div>
      ) : (
        <nav
          className="flex items-center gap-1 sm:gap-3"
          aria-label="Tài khoản"
        >
          <Link
            href="/dang-nhap"
            className="rounded-xl px-3 py-2 font-medium whitespace-nowrap hover:bg-brand-soft hover:text-ink"
          >
            Đăng nhập
          </Link>
          <Link
            href="/dang-ky"
            className="btn-primary whitespace-nowrap max-[350px]:hidden"
          >
            Đăng ký
          </Link>
        </nav>
      )}
    </header>
  );
}
