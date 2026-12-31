import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeading } from "@/components/admin/AdminHeading";
import { AdminPage } from "@/components/admin/AdminPage";
import { CATEGORIES } from "@/components/admin/admin-menu";
import { ICON_COLORS, ICON_TINTS } from "@/components/admin/icon-colors";

export const metadata: Metadata = { title: "Danh mục" };

/** Mỗi nhóm một khung trắng, trong khung là các ô lớn, bấm vào ô nào thì mở danh mục đó */
export default function CategoriesPage() {
  return (
    <AdminPage>
      <AdminHeading title="Danh mục" />
      {CATEGORIES.map(({ label: group, icon: GroupIcon, pages }) => (
        <section
          key={group}
          className="mt-5 rounded-2xl border border-line bg-white p-7"
        >
          <h2 className="flex items-center gap-3.5 text-[1.3125rem]">
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-xl text-white ${ICON_COLORS.brand}`}
            >
              <GroupIcon size={21} aria-hidden />
            </span>
            {group}
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {pages.map(({ href, label, icon: Icon, color }) => (
              <li
                key={href}
                className={`group/tile relative flex h-60 flex-col justify-between overflow-hidden rounded-2xl p-7 transition-shadow hover:shadow-lg ${ICON_TINTS[color]}`}
              >
                {/* Icon lớn chìm ở góc cho ô đỡ trống */}
                <Icon
                  size={190}
                  strokeWidth={1.2}
                  aria-hidden
                  className="absolute -right-7 -bottom-9 text-ink opacity-6 transition-transform duration-300 group-hover/tile:scale-110"
                />
                <div className="flex items-start justify-between">
                  <span
                    className={`grid size-20 place-items-center rounded-2xl text-white shadow-md ${ICON_COLORS[color]}`}
                  >
                    <Icon size={36} aria-hidden />
                  </span>
                  <span className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-sm transition-colors group-hover/tile:bg-brand group-hover/tile:text-white">
                    <ArrowRight size={20} aria-hidden />
                  </span>
                </div>
                <Link
                  href={href}
                  className="text-[1.375rem] font-semibold text-ink after:absolute after:inset-0 after:rounded-2xl"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </AdminPage>
  );
}
