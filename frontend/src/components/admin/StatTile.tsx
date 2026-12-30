import type { LucideIcon } from "lucide-react";
import Link from "next/link";

/** Nền của icon, mỗi ô một màu cho dễ phân biệt */
const COLORS = {
  brand: "bg-brand",
  accent: "bg-accent",
  sky: "bg-sky",
  violet: "bg-violet",
};

/** Ô một con số ở trang Tổng quan: icon bên trái, tên và số bên phải. Có href thì bấm được để mở trang quản lý */
export function StatTile({
  icon: Icon,
  color,
  label,
  value,
  href,
}: {
  icon: LucideIcon;
  color: keyof typeof COLORS;
  label: string;
  value: number;
  href?: string;
}) {
  return (
    <li
      className={`relative flex items-center gap-4 rounded-2xl border border-line bg-white p-4 ${href ? "transition-colors hover:border-brand" : ""}`}
    >
      <span
        className={`grid size-13 shrink-0 place-items-center rounded-2xl text-white ${COLORS[color]}`}
      >
        <Icon size={23} aria-hidden />
      </span>
      <div className="min-w-0">
        {href ? (
          <Link
            href={href}
            className="font-medium after:absolute after:inset-0"
          >
            {label}
          </Link>
        ) : (
          <span className="font-medium">{label}</span>
        )}
        <p className="text-2xl leading-tight font-semibold text-ink">
          {value.toLocaleString("vi-VN")}
        </p>
      </div>
    </li>
  );
}
