"use client";

import { Heart, LockKeyhole, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/ho-so", label: "Thông tin cá nhân", icon: UserRound },
  { href: "/ho-so/so-thich", label: "Sở thích du lịch", icon: Heart },
  { href: "/ho-so/mat-khau", label: "Đổi mật khẩu", icon: LockKeyhole },
];

/** Các mục của trang Hồ sơ, đang ở mục nào thì mục đó có nền */
export function ProfileNav() {
  const path = usePathname();
  return (
    <nav aria-label="Hồ sơ" className="border-t border-line p-3">
      {ITEMS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={path === href ? "page" : undefined}
          className={`flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition-colors ${path === href ? "bg-brand-soft text-brand" : "text-ink hover:bg-field"}`}
        >
          <Icon size={20} aria-hidden />
          {label}
        </Link>
      ))}
    </nav>
  );
}
