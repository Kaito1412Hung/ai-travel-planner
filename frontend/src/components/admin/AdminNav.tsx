"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { type AdminLink, GROUPS, isAt, LINKS } from "./admin-menu";

/** Các chức năng trên thanh bên, đang ở trang nào thì dòng đó sáng lên. Thêm trang mới ở admin-menu.ts */
export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Quản trị" className="space-y-4 px-3 py-5">
      <LinkList links={LINKS} path={path} />
      {GROUPS.map((group) => (
        <NavGroup key={group.label} {...group} path={path} />
      ))}
    </nav>
  );
}

/** Tên nhóm chữ in hoa: bấm để sổ ra hoặc thu lại, đang ở một trang bên trong thì mở sẵn */
function NavGroup({
  label,
  pages,
  path,
}: {
  label: string;
  pages: AdminLink[];
  path: string;
}) {
  const inside = pages.some(({ href }) => isAt(path, href));
  const [open, setOpen] = useState(inside);
  return (
    <div>
      {/* Đang ở trong mà thu lại thì tên nhóm sáng thay cho dòng đã ẩn */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-3.5 text-xs font-semibold tracking-wide uppercase transition-colors hover:text-white focus-visible:outline-white ${inside && !open ? "bg-brand text-white" : "text-white/80"}`}
      >
        {label}
        <ChevronDown
          size={15}
          aria-hidden
          className={`transition-transform duration-200 ${open ? "" : "-rotate-90"}`}
        />
      </button>
      {/* Hàng của grid đổi từ 0fr sang 1fr nên sổ ra êm. inert: đang thu lại thì phím Tab không vào được */}
      <div
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-200 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="pt-1">
            <LinkList links={pages} path={path} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Danh sách link có đường kẻ mảnh bên trái */
function LinkList({ links, path }: { links: AdminLink[]; path: string }) {
  return (
    <ul className="space-y-1 border-l border-white/25 pl-1.5">
      {links.map(({ href, label, icon: Icon }) => {
        const active = isAt(path, href);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors focus-visible:-outline-offset-2 focus-visible:outline-white ${active ? "bg-brand text-white" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon size={18} aria-hidden />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
