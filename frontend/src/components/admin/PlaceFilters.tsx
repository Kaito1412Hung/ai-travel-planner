"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { filterQuery } from "@/components/explore/filter-href";
import { FIELD, Field, fieldBorder } from "@/components/form/Field";
import { Select } from "@/components/form/Select";
import { type City, PLACE_TYPES, type PlaceFilter } from "@/lib/places";

/** Ngừng gõ chừng này mili giây thì mới tìm, khỏi tìm lại sau từng chữ */
const TYPING_PAUSE = 400;

/** Khung tìm và lọc trên bảng, không có nút Tìm: chọn xong hoặc ngừng gõ là lọc ngay */
export function PlaceFilters({
  filter,
  cities,
}: {
  filter: PlaceFilter;
  cities: City[];
}) {
  const router = useRouter();
  const text = useRef<HTMLInputElement>(null);
  const timer = useRef(0);

  // Rời trang khi đang chờ thì thôi, không tìm nữa
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Bấm "Danh sách" ở thanh bên thì từ đang tìm mất, ô này trống theo. Đang gõ thì không đụng vào
  useEffect(() => {
    const input = text.current;
    if (input && input !== document.activeElement && !timer.current)
      input.value = filter.q;
  }, [filter.q]);

  function hrefOf(change: Partial<PlaceFilter> = {}) {
    window.clearTimeout(timer.current);
    timer.current = 0; // không còn chữ nào đang chờ tìm
    const q = text.current?.value.trim() ?? "";
    return `/quan-ly/dia-diem?${filterQuery({ ...filter, q, ...change })}`;
  }

  /** replace: gõ nhiều lần vẫn chỉ tính một trang, bấm Quay lại không phải lùi từng chữ */
  const searchText = () => router.replace(hrefOf());

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        searchText();
      }}
      className="mt-5 mb-4 grid items-end gap-3 rounded-2xl border border-line bg-white p-4 md:grid-cols-3"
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
            onChange={() => {
              window.clearTimeout(timer.current);
              timer.current = window.setTimeout(searchText, TYPING_PAUSE);
            }}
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
          onChoose={(city) => router.push(hrefOf({ city }))}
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
          onChoose={(type) => router.push(hrefOf({ type }))}
        />
      </Field>
    </form>
  );
}
