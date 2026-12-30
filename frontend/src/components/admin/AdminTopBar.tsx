import { ChevronDown, Globe, UserRound } from "lucide-react";
import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { LogoutButton } from "@/components/LogoutButton";
import type { User } from "@/lib/session";
import { AdminCrumbs } from "./AdminCrumbs";

const MENU = "menu-admin";
const ITEM =
  "flex items-center gap-1.5 rounded-lg px-3 py-2.5 font-medium hover:bg-brand-soft";

/** Thanh ngang phía trên của trang quản trị: đang ở đâu, và tên admin bấm vào thì xổ ra Hồ sơ, Xem trang web, Đăng xuất */
export function AdminTopBar({ user }: { user: User }) {
  return (
    <header className="sticky top-0 z-20 flex h-18 items-center gap-4 border-b border-line bg-white px-6 lg:px-8">
      <AdminCrumbs />
      {/* popover: trình duyệt tự lo mở, đóng khi bấm ra ngoài hoặc bấm Esc */}
      <button
        type="button"
        popoverTarget={MENU}
        className="flex min-w-0 cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-left hover:bg-field"
      >
        <Avatar name={user.name} url={user.avatarUrl} />
        <span className="min-w-0 leading-snug">
          <span className="block max-w-48 truncate text-sm font-semibold text-ink">
            {user.name}
          </span>
          <span className="block text-xs">Quản trị viên</span>
        </span>
        <ChevronDown size={16} aria-hidden className="shrink-0 text-ink" />
      </button>
      <div
        id={MENU}
        popover="auto"
        className="fixed inset-auto top-17 right-6 w-52 rounded-xl border border-line bg-white p-1.5 text-sm text-ink shadow-xl shadow-ink/15 lg:right-8 [&_button]:w-full"
      >
        <Link href="/ho-so" className={ITEM}>
          <UserRound size={18} aria-hidden />
          Hồ sơ
        </Link>
        <Link href="/" className={ITEM}>
          <Globe size={18} aria-hidden />
          Xem trang web
        </Link>
        <LogoutButton />
      </div>
    </header>
  );
}
