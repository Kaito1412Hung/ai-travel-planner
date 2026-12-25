"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ALL_HREF } from "./explore/filter-href";
import { NAV_ITEM } from "./NavLink";

interface Region {
  name: string;
  cities: { slug: string; name: string }[];
}

/** Mục "Điểm đến": rê chuột hoặc bấm vào thì xổ ra các nơi, chia theo miền */
export function DestinationMenu({ regions }: { regions: Region[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) =>
        event.pointerType === "mouse" && setOpen(false)
      }
      onBlur={(event) => {
        // Bấm Tab đi ra khỏi menu thì đóng lại
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        // detail = 0 là bấm bằng bàn phím. Bấm chuột thì menu đã mở sẵn từ lúc rê vào, không đóng lại
        onClick={(event) => setOpen(event.detail === 0 ? !open : true)}
        className={`${NAV_ITEM} flex cursor-pointer items-center gap-1.5`}
      >
        Điểm đến
        <ChevronDown
          size={16}
          aria-hidden
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute top-full left-0 z-20 pt-1.5">
          <div className="rounded-2xl bg-white px-7 py-6 text-body shadow-2xl shadow-ink/25">
            <div className="grid grid-cols-[repeat(3,8.5rem)] gap-5">
              {regions.map(({ name, cities }) => (
                <div key={name}>
                  <p className="mb-2 font-heading text-sm font-semibold text-ink">
                    {name}
                  </p>
                  <ul>
                    {cities.map((city) => (
                      <li key={city.slug}>
                        <Link
                          href={`/kham-pha?noi=${city.slug}`}
                          onClick={() => setOpen(false)}
                          className="block rounded-md py-1 hover:text-brand"
                        >
                          {city.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link
              href={ALL_HREF}
              onClick={() => setOpen(false)}
              className="mt-4 block border-t border-line pt-4 font-medium text-brand hover:underline"
            >
              Xem tất cả địa điểm
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
