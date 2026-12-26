"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { filterQuery } from "@/components/explore/filter-href";
import { FIELD, fieldBorder } from "@/components/form/Field";
import { Select } from "@/components/form/Select";
import { type City, PLACE_TYPES, type PlaceFilter } from "@/lib/places";

/** Hàng ô tìm và lọc trên bảng. Chọn xong là lọc ngay, gõ tên thì bấm Enter */
export function PlaceFilters({
  filter,
  cities,
}: {
  filter: PlaceFilter;
  cities: City[];
}) {
  const router = useRouter();
  const text = useRef<HTMLInputElement>(null);

  function search(change: Partial<PlaceFilter> = {}) {
    const q = text.current?.value.trim() ?? "";
    router.push(
      `/quan-ly/dia-diem?${filterQuery({ ...filter, q, ...change })}`,
    );
  }

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        search();
      }}
      className="mt-6 grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_auto]"
    >
      <div className="relative">
        <Search
          size={20}
          aria-hidden
          className="absolute top-1/2 left-4 -translate-y-1/2 text-brand"
        />
        <input
          ref={text}
          type="search"
          aria-label="Tên địa điểm"
          defaultValue={filter.q}
          maxLength={100}
          placeholder="Tìm theo tên, nơi đến, tỉnh"
          className={`${FIELD} ${fieldBorder()} pl-12`}
        />
      </div>
      <Select
        name="city"
        aria-label="Điểm đến"
        options={[
          { value: "", label: "Tất cả điểm đến" },
          ...cities.map(({ slug, name }) => ({ value: slug, label: name })),
        ]}
        defaultValue={filter.city}
        onChoose={(city) => search({ city })}
      />
      <Select
        name="type"
        aria-label="Loại"
        options={[
          { value: "", label: "Tất cả loại" },
          ...PLACE_TYPES.map(({ slug, name }) => ({
            value: slug,
            label: name,
          })),
        ]}
        defaultValue={filter.type}
        onChoose={(type) => search({ type })}
      />
      <button type="submit" className="btn-primary">
        Tìm
      </button>
    </form>
  );
}
