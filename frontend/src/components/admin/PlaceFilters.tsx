"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { filterQuery } from "@/components/explore/filter-href";
import { FIELD, Field, fieldBorder } from "@/components/form/Field";
import { Select } from "@/components/form/Select";
import { type City, PLACE_TYPES, type PlaceFilter } from "@/lib/places";

/** Khung tìm và lọc trên bảng. Chọn xong là lọc ngay, gõ tên thì bấm Enter */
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
      className="mt-5 mb-4 grid items-end gap-3 rounded-2xl border border-line bg-white p-4 md:grid-cols-[1.6fr_1fr_1fr_auto]"
    >
      <Field name="q" label="Tìm kiếm">
        <div className="relative">
          <Search
            size={20}
            aria-hidden
            className="absolute top-1/2 left-4 -translate-y-1/2 text-brand"
          />
          <input
            ref={text}
            type="search"
            id="q"
            defaultValue={filter.q}
            maxLength={100}
            placeholder="Tên địa điểm, nơi đến, tỉnh"
            className={`${FIELD} ${fieldBorder()} pl-12`}
          />
        </div>
      </Field>
      <Field name="city" label="Điểm đến">
        <Select
          id="city"
          name="city"
          options={[
            { value: "", label: "Tất cả điểm đến" },
            ...cities.map(({ slug, name }) => ({ value: slug, label: name })),
          ]}
          defaultValue={filter.city}
          onChoose={(city) => search({ city })}
        />
      </Field>
      <Field name="type" label="Loại">
        <Select
          id="type"
          name="type"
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
      </Field>
      <button type="submit" className="btn-primary">
        Tìm
      </button>
    </form>
  );
}
