"use client";

import { useState } from "react";

/** Nút chọn miền, bấm miền nào thì hiện hàng địa điểm của miền đó */
export function RegionTabs({
  regions,
  start,
}: {
  regions: { name: string; content: React.ReactNode }[];
  start: string;
}) {
  const [selected, setSelected] = useState(start);
  return (
    <>
      <div className="mb-4.5 flex flex-wrap gap-2">
        {regions.map(({ name }) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === selected}
            onClick={() => setSelected(name)}
            className={`cursor-pointer rounded-full border px-4.5 py-1.5 font-medium ${name === selected ? "border-brand bg-brand-soft text-brand" : "border-line hover:border-brand"}`}
          >
            {name}
          </button>
        ))}
      </div>
      {/* key: đổi miền thì hàng địa điểm quay về đầu */}
      <div key={selected}>
        {regions.find(({ name }) => name === selected)?.content}
      </div>
    </>
  );
}
