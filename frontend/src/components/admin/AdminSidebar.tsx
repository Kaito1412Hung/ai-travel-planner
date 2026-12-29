import { Globe } from "lucide-react";
import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { Logo } from "@/components/Logo";
import { LogoutButton } from "@/components/LogoutButton";
import type { User } from "@/lib/session";
import { AdminNav } from "./AdminNav";

/** Thanh bên trái của trang quản trị, đứng yên khi cuộn. data-clear: logo và nút đăng xuất đổi sang màu trắng */
export function AdminSidebar({ user }: { user: User }) {
  return (
    <aside
      data-clear
      className="group/header flex flex-col bg-ink px-4 py-6 text-white lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto"
    >
      <div className="px-3 pb-7">
        <Logo href="/quan-ly" />
      </div>
      <AdminNav />
      <div className="mt-auto border-t border-white/15 pt-4">
        <Link
          href="/"
          className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 font-medium transition-colors hover:bg-white/15"
        >
          <Globe size={18} aria-hidden />
          Xem trang web
        </Link>
        <LogoutButton />
        <Link
          href="/ho-so"
          aria-label={`Hồ sơ của ${user.name}`}
          className="mt-2 flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/15"
        >
          <Avatar name={user.name} url={user.avatarUrl} />
          <span className="truncate font-medium">{user.name}</span>
        </Link>
      </div>
    </aside>
  );
}
