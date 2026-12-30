"use client";

import { useState } from "react";
import { Field } from "@/components/form/Field";
import { Select } from "@/components/form/Select";
import { isAllDay, type Place, shortTime } from "@/lib/places";

const ALL_DAY = "ca-ngay";

/** Các mốc cách nhau 30 phút, bắt đầu từ giờ hay dùng để khỏi cuộn lâu. current: giờ đang lưu có thể lẻ, như 16:45 */
function timesFrom(hour: number, current = "") {
  const times = Array.from({ length: 48 }, (_, index) => {
    const at = (hour * 2 + index) % 48;
    return `${String(Math.floor(at / 2)).padStart(2, "0")}:${at % 2 ? "30" : "00"}`;
  });
  if (current && !times.includes(current)) times.unshift(current);
  return times.map((time) => ({ value: time, label: shortTime(time) }));
}

/** Hai ô chọn này → giờ mở và giờ đóng để gửi đi */
export function readHours({ opens = "", closes = "" }: Record<string, string>) {
  if (opens === ALL_DAY) return { opens: "00:00", closes: "24:00" };
  return { opens, closes: opens && closes };
}

/** Giờ mở cửa: để trống, cả ngày, hoặc chọn giờ mở thì hiện thêm ô giờ đóng */
export function HoursField({
  place,
  errors,
  clearErrors,
}: {
  place?: Place;
  errors: Record<string, string>;
  clearErrors: (...names: string[]) => void;
}) {
  const allDay = place && isAllDay(place);
  const [opens, setOpens] = useState(allDay ? ALL_DAY : (place?.opens ?? ""));
  const hasClosing = opens !== "" && opens !== ALL_DAY;
  return (
    <Field
      name="opens"
      label="Giờ mở cửa"
      hint="Chưa chắc thì để trống"
      error={errors.opens ?? errors.closes}
    >
      <div className="flex items-center gap-2.5">
        <div className="grow basis-0">
          <Select
            id="opens"
            name="opens"
            empty="Chưa rõ"
            options={[
              { value: ALL_DAY, label: "Cả ngày" },
              ...timesFrom(5, allDay ? "" : place?.opens),
            ]}
            defaultValue={opens}
            error={errors.opens}
            onChoose={(value) => {
              setOpens(value);
              clearErrors("closes");
            }}
          />
        </div>
        {hasClosing && (
          <>
            đến
            <div className="grow basis-0">
              <Select
                name="closes"
                aria-label="Giờ đóng cửa"
                empty="Giờ đóng"
                options={timesFrom(12, allDay ? "" : place?.closes)}
                defaultValue={allDay ? "" : place?.closes}
                error={errors.closes}
              />
            </div>
          </>
        )}
      </div>
    </Field>
  );
}
