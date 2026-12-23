"use client";

import {
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Search,
  Store,
  TreePalm,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import type { PlaceFilter } from "@/lib/places";
import { filterHref } from "./filter-href";

interface Option {
  slug: string;
  name: string;
}

const ICONS: Record<string, typeof Compass> = {
  "": Compass,
  bien: TreePalm,
  "nui-rung": Mountain,
  "di-tich": Landmark,
  "pho-cho": Store,
};
const FIELD =
  "flex h-14 items-center gap-3 rounded-xl border border-line px-4 text-brand focus-within:border-brand";
const INPUT =
  "h-full w-full min-w-0 bg-transparent font-medium text-ink outline-none placeholder:font-normal placeholder:text-body";

/** Khung tìm kiếm trên ảnh: hàng nút loại, ô chọn nơi, ô gõ tên. Mỗi lần đổi là sang địa chỉ mới có bộ lọc */
export function SearchPanel({
  filter,
  cities,
  types,
}: {
  filter: PlaceFilter;
  cities: Option[];
  types: Option[];
}) {
  const router = useRouter();
  const city = useRef<HTMLSelectElement>(null);
  const q = useRef<HTMLInputElement>(null);

  function search(type = filter.type) {
    const href = filterHref({
      q: q.current?.value.trim() ?? "",
      city: city.current?.value ?? "",
      type,
    });
    router.push(href);
  }

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        search();
      }}
      className="rounded-2xl bg-white px-5 pt-3.5 pb-5 text-left shadow-2xl shadow-ink/40"
    >
      <div className="mb-4 flex flex-wrap gap-1.5 border-b border-line pb-3">
        {[{ slug: "", name: "Tất cả" }, ...types].map(({ slug, name }) => {
          const Icon = ICONS[slug] ?? Compass;
          const active = slug === filter.type;
          return (
            <button
              key={slug}
              type="button"
              aria-pressed={active}
              onClick={() => search(slug)}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-medium ${active ? "bg-brand text-white" : "text-ink hover:bg-brand-soft"}`}
            >
              <Icon size={20} strokeWidth={1.8} aria-hidden />
              {name}
            </button>
          );
        })}
      </div>
      <div className="grid gap-3 md:grid-cols-[1fr_1.5fr_auto]">
        <label className={FIELD}>
          <MapPin size={20} aria-hidden className="shrink-0" />
          <select
            ref={city}
            aria-label="Điểm đến"
            defaultValue={filter.city}
            onChange={() => search()}
            className={`${INPUT} cursor-pointer`}
          >
            <option value="">Tất cả điểm đến</option>
            {cities.map(({ slug, name }) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className={FIELD}>
          <Search size={20} aria-hidden className="shrink-0" />
          <input
            ref={q}
            type="search"
            aria-label="Tên địa điểm"
            defaultValue={filter.q}
            maxLength={100}
            placeholder="Tên địa điểm, ví dụ: cầu Rồng"
            className={INPUT}
          />
        </label>
        <button type="submit" className="btn-accent h-14 px-8 text-[1.06rem]">
          Tìm kiếm
        </button>
      </div>
    </form>
  );
}
