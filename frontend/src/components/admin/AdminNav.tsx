"use client";

import { LayoutDashboard, MapPinned, UsersRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const HOME = "/quan-ly";

/** Làm thêm trang quản lý thì thêm một dòng ở đây. also: trang con không nằm dưới href */
const ITEMS = [
  { href: HOME, label: "Dashboard", icon: LayoutDashboard },
  {
    href: "/quan-ly/dia-diem",
    label: "Địa điểm",
    icon: MapPinned,
    also: "/quan-ly/them-dia-diem",
  },
  { href: "/quan-ly/tai-khoan", label: "Tài khoản", icon: UsersRound },
];

/** Các chức năng trên thanh bên, đang ở mục nào (kể cả trang con) thì mục đó sáng lên */
export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Quản trị" className="space-y-1">
      {ITEMS.map(({ href, label, icon: Icon, also }) => {
        const active =
          path === href ||
          path === also ||
          (href !== HOME && path.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition-colors ${active ? "bg-brand text-white" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
          >
            <Icon size={20} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
