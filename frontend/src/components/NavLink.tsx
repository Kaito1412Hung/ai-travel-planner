"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Dáng chung của các mục trong thanh menu: nền đổi theo menu đang trong suốt hay đang trắng */
export const NAV_ITEM =
  "rounded-lg px-3.5 py-2.5 font-medium whitespace-nowrap hover:bg-brand-soft group-data-clear/header:hover:bg-white/15";

/** Một mục trong thanh menu, đang ở trang nào thì mục đó có nền */
export function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${NAV_ITEM} ${active ? "bg-brand-soft text-brand group-data-clear/header:bg-white/15 group-data-clear/header:text-white" : ""}`}
    >
      {children}
    </Link>
  );
}
