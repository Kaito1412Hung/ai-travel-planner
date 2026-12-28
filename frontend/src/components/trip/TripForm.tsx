"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DateRange } from "@/components/form/DateRange";
import { Field } from "@/components/form/Field";
import { Select } from "@/components/form/Select";
import { Stepper } from "@/components/form/Stepper";
import { TextArea } from "@/components/form/TextArea";
import { TextField } from "@/components/form/TextField";
import { apiPost } from "@/lib/api";
import type { City } from "@/lib/places";
import { MAX_PEOPLE } from "@/lib/trips";
import { useApiForm } from "@/lib/use-api-form";
import { TripCard } from "./TripCard";

/** Form tạo chuyến đi. Bên phải là thẻ xem trước, đổi theo từng ô vừa điền */
export function TripForm({
  cities,
  today,
  chosen,
}: {
  cities: Pick<City, "slug" | "name" | "coverPhoto">[];
  today: string;
  /** Những gì đã chọn từ trang trước */
  chosen: { city?: string; days?: number; people: number };
}) {
  const router = useRouter();
  const [citySlug, setCitySlug] = useState(chosen.city ?? "");
  const [dates, setDates] = useState({ start: "", end: "" });
  const [people, setPeople] = useState(chosen.people);
  const [name, setName] = useState("");
  const city = cities.find(({ slug }) => slug === citySlug);
  const defaultName = city ? `Chuyến đi ${city.name}` : "Chuyến đi mới";

  const form = useApiForm(async (values) => {
    await apiPost("trips", { ...values, people });
    router.push("/#chuyen-di");
    return "Đã tạo chuyến đi";
  });
  const { errors } = form;

  return (
    <form
      onSubmit={form.onSubmit}
      onChange={form.onChange}
      method="post"
      noValidate
      className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_21rem]"
    >
      <div className="space-y-7 rounded-2xl border border-line bg-white p-8">
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-[1fr_auto]">
          <Field name="city" label="Bạn muốn đi đâu?" error={errors.city}>
            <Select
              id="city"
              name="city"
              empty="Chọn điểm đến"
              options={cities.map(({ slug, name: label }) => ({
                value: slug,
                label,
              }))}
              defaultValue={citySlug}
              onChoose={setCitySlug}
              error={errors.city}
            />
          </Field>
          <Stepper
            name="people"
            label="Mấy người đi?"
            unit="người"
            min={1}
            max={MAX_PEOPLE}
            value={people}
            onChange={setPeople}
            error={errors.people}
          />
        </div>
        <DateRange
          label="Đi ngày nào?"
          today={today}
          days={chosen.days}
          value={dates}
          onChange={(next) => {
            setDates(next);
            form.clearErrors("startDate", "endDate");
          }}
          error={errors.startDate ?? errors.endDate}
        />
        <TextField
          name="name"
          label="Tên chuyến đi"
          placeholder={defaultName}
          maxLength={100}
          value={name}
          onChange={(event) => setName(event.target.value)}
          hint="Để trống thì web tự đặt theo điểm đến"
          error={errors.name}
        />
        <TextArea
          name="note"
          label="Ghi chú"
          placeholder="Ví dụ: đặt phòng gần biển, có một bạn ăn chay"
          maxLength={500}
          hint="Không bắt buộc, chỉ mình bạn thấy"
          error={errors.note}
        />
      </div>

      <div className="lg:sticky lg:top-25">
        <TripCard
          trip={{
            name: name.trim() || defaultName,
            cityName: city?.name ?? "",
            coverPhoto: city?.coverPhoto ?? null,
            startDate: dates.start,
            endDate: dates.end,
            people,
          }}
        />
        {/* Tạo xong thì khoá nút luôn trong lúc chuyển trang, bấm hai lần không ra hai chuyến */}
        <button
          type="submit"
          disabled={form.pending || Boolean(form.done)}
          className="btn-accent mt-4 w-full py-3.5 text-[1.05rem]"
        >
          {form.pending ? "Đang lưu…" : form.done || "Tạo chuyến đi"}
        </button>
        <p
          role="alert"
          className="mt-3 text-center font-medium text-danger empty:hidden"
        >
          {form.message ||
            (Object.keys(errors).length > 0 &&
              "Còn ô chưa đúng, bạn xem lại nhé")}
        </p>
      </div>
    </form>
  );
}
