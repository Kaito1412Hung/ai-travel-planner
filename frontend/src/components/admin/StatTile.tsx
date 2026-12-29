import type { LucideIcon } from "lucide-react";
import Link from "next/link";

/** Ô một con số trên Dashboard. Có href thì bấm được để mở trang quản lý */
export function StatTile({
  icon: Icon,
  label,
  value,
  note,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  note: string;
  href?: string;
}) {
  return (
    <li
      className={`relative rounded-2xl border border-line bg-white p-6 ${href ? "transition-colors hover:border-brand" : ""}`}
    >
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
          <Icon size={20} aria-hidden />
        </span>
        {href ? (
          <Link
            href={href}
            className="font-medium text-ink after:absolute after:inset-0"
          >
            {label}
          </Link>
        ) : (
          <span className="font-medium text-ink">{label}</span>
        )}
      </div>
      <p className="mt-4 text-4xl font-semibold text-ink">
        {value.toLocaleString("vi-VN")}
      </p>
      <p className="mt-1 text-sm">{note}</p>
    </li>
  );
}
