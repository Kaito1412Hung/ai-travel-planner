"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { addDays, MAX_YEARS_AHEAD, tripDates, tripLength } from "@/lib/trips";

const WEEKDAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const WEEKDAY_NAMES = [
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
  "Chủ nhật",
];
const ARROW =
  "absolute top-0 grid size-9 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-brand-soft hover:text-brand disabled:invisible";

/** Tháng ở dạng 2027-01, cộng thêm mấy tháng */
function addMonths(month: string, count: number) {
  const date = new Date(`${month}-01`);
  date.setUTCMonth(date.getUTCMonth() + count);
  return date.toISOString().slice(0, 7);
}

/** Các ngày trong tháng, và ngày 1 rơi vào cột thứ mấy (0 là thứ Hai) */
function daysOf(month: string) {
  const first = `${month}-01`;
  const offset = (new Date(first).getUTCDay() + 6) % 7;
  const total = Number(addDays(`${addMonths(month, 1)}-01`, -1).slice(8));
  return {
    offset,
    dates: Array.from({ length: total }, (_, index) => addDays(first, index)),
  };
}

export interface Dates {
  start: string;
  end: string;
}

/**
 * Lịch hai tháng để chọn ngày đi, ngày về: bấm lần đầu là ngày đi, lần hai là ngày về.
 * days: biết trước đi mấy ngày thì bấm ngày đi xong ngày về tự tính, bấm thêm lần nữa để đổi.
 * today: server truyền xuống để hai bên cùng một ngày
 */
export function DateRange({
  label,
  today,
  days,
  value: { start, end },
  onChange,
  error,
}: {
  label: string;
  today: string;
  days?: number;
  value: Dates;
  onChange: (dates: Dates) => void;
  error?: string;
}) {
  const firstMonth = today.slice(0, 7);
  const lastDate = `${Number(today.slice(0, 4)) + MAX_YEARS_AHEAD}${today.slice(4)}`;
  const [month, setMonth] = useState(start.slice(0, 7) || firstMonth);
  const [choosingEnd, setChoosingEnd] = useState(false);
  const [hovered, setHovered] = useState("");
  // Chưa chọn ngày về thì tô thử tới chỗ con chuột đang đứng
  const shownEnd = end || (hovered > start ? hovered : "");

  function choose(date: string) {
    if (choosingEnd && date >= start) {
      onChange({ start, end: date });
      setChoosingEnd(false);
    } else {
      onChange({ start: date, end: days ? addDays(date, days - 1) : "" });
      setChoosingEnd(true);
    }
  }

  return (
    <fieldset>
      <legend className="font-semibold text-ink">{label}</legend>
      <p role="status" className="mt-0.5 text-sm">
        {!start
          ? "Bấm vào ngày đi trên lịch"
          : !end
            ? "Bấm tiếp vào ngày về"
            : `${tripDates(start, end)} · ${tripLength(start, end)}`}
      </p>
      <div
        role="group"
        aria-label={label}
        data-invalid={Boolean(error)} // khung không phải ô nhập nên không dùng aria-invalid được
        tabIndex={-1}
        className={`relative mt-2 rounded-xl border px-5 py-4 outline-none ${error ? "border-danger" : "border-line"}`}
      >
        <div className="relative grid gap-x-9 gap-y-6 md:grid-cols-2">
          <button
            type="button"
            aria-label="Tháng trước"
            disabled={month <= firstMonth}
            onClick={() => setMonth(addMonths(month, -1))}
            className={`${ARROW} left-0`}
          >
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Tháng sau"
            disabled={addMonths(month, 1) >= lastDate.slice(0, 7)}
            onClick={() => setMonth(addMonths(month, 1))}
            className={`${ARROW} right-0`}
          >
            <ChevronRight size={20} aria-hidden />
          </button>
          {[month, addMonths(month, 1)].map((shown) => {
            const { offset, dates } = daysOf(shown);
            return (
              <div key={shown}>
                <p className="flex h-9 items-center justify-center font-semibold text-ink">
                  Tháng {Number(shown.slice(5))}, {shown.slice(0, 4)}
                </p>
                <div
                  className="mt-2 grid grid-cols-7 gap-y-1 text-center"
                  onMouseLeave={() => setHovered("")}
                >
                  {WEEKDAYS.map((name) => (
                    <span key={name} aria-hidden className="pb-1 text-sm">
                      {name}
                    </span>
                  ))}
                  {dates.map((date, index) => {
                    const isStart = date === start;
                    const isEnd = date === shownEnd;
                    const picked = isStart || (isEnd && Boolean(end));
                    const inside = date >= start && date <= shownEnd;
                    return (
                      <div
                        key={date}
                        style={
                          index === 0
                            ? { gridColumnStart: offset + 1 }
                            : undefined
                        }
                        className={`${inside && start ? "bg-brand-soft" : ""} ${isStart ? "rounded-l-full" : ""} ${isEnd ? "rounded-r-full" : ""}`}
                      >
                        <button
                          type="button"
                          disabled={date < today || date > lastDate}
                          aria-pressed={picked}
                          aria-label={`${WEEKDAY_NAMES[(offset + index) % 7]} ${tripDates(date, date)}`}
                          onClick={() => choose(date)}
                          onMouseEnter={() => setHovered(date)}
                          className={`mx-auto grid size-10 place-items-center rounded-full transition-colors enabled:cursor-pointer disabled:text-body/35 ${picked ? "bg-brand font-semibold text-white" : "enabled:text-ink enabled:hover:ring-2 enabled:hover:ring-brand"}`}
                        >
                          {index + 1}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <input type="hidden" name="startDate" value={start} />
      <input type="hidden" name="endDate" value={end} />
      {error && <p className="mt-1.5 text-sm text-danger">{error}</p>}
    </fieldset>
  );
}
