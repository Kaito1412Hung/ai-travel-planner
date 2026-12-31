"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIES, GROUPS, isAt, LINKS } from "./admin-menu";

/** Có href thì bấm được. Tên nhóm (Địa điểm, Cài đặt) không có trang riêng nên không có href */
type Crumb = { label: string; href?: string };

/** Đang ở nhóm nào, trang nào. Trang đứng riêng thì đi từ Tổng quan, không có trên thanh bên là Hồ sơ */
function crumbs(path: string): Crumb[] {
  for (const { label, pages } of GROUPS) {
    const page = pages.find(({ href }) => isAt(path, href));
    if (!page) continue;
    if (path === page.href) return [{ label }, page];
    const category = CATEGORIES.flatMap(({ pages }) => pages).find(({ href }) =>
      isAt(path, href),
    );
    return [{ label }, page, category ?? { label: "Sửa địa điểm" }];
  }
  const [home] = LINKS;
  if (path === home.href) return [home];
  return [
    home,
    LINKS.slice(1).find(({ href }) => isAt(path, href)) ?? { label: "Hồ sơ" },
  ];
}

/** Dòng chỉ đường góc trái thanh ngang: Cài đặt › Danh mục › Vai trò. Bấm tên phía trước để quay lại */
export function AdminCrumbs() {
  const items = crumbs(usePathname());
  return (
    <nav
      aria-label="Đường dẫn"
      className="mr-auto flex items-center gap-2 text-sm"
    >
      {items.map(({ label, href }, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={label} className="flex items-center gap-2">
            {index > 0 && <ChevronRight size={14} aria-hidden />}
            {isLast ? (
              <span className="font-semibold text-ink">{label}</span>
            ) : href ? (
              <Link
                href={href}
                className="underline-offset-4 transition-colors hover:text-brand hover:underline"
              >
                {label}
              </Link>
            ) : (
              label
            )}
          </span>
        );
      })}
    </nav>
  );
}
