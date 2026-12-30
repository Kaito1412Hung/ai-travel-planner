"use client";

import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { GROUPS, isAt, LINKS } from "./admin-menu";

/** Đang ở nhóm nào, trang nào. Trang đứng riêng thì đi từ Tổng quan, không có trên thanh bên là Hồ sơ */
function crumbs(path: string) {
  for (const { label, pages } of GROUPS) {
    const page = pages.find(({ href }) => isAt(path, href));
    if (page) return [label, path === page.href ? page.label : "Sửa địa điểm"];
  }
  const [home] = LINKS;
  if (path === home.href) return [home.label];
  return [
    home.label,
    LINKS.find(({ href }) => isAt(path, href))?.label ?? "Hồ sơ",
  ];
}

/** Dòng chỉ đường góc trái thanh ngang: Địa điểm › Danh sách */
export function AdminCrumbs() {
  const names = crumbs(usePathname());
  return (
    <p className="mr-auto flex items-center gap-2 text-sm">
      {names.map((name, index) => (
        <span
          key={name}
          className="flex items-center gap-2 last:font-semibold last:text-ink"
        >
          {index > 0 && <ChevronRight size={14} aria-hidden />}
          {name}
        </span>
      ))}
    </p>
  );
}
