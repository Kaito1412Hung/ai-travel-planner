"use client";

import { CalendarDays, MapPin, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import type { SubmitEvent } from "react";
import { Select } from "@/components/form/Select";
import type { City } from "@/lib/places";
import { newTripHref } from "@/lib/trips";

const choices = (numbers: number[], unit: string) =>
  numbers.map((number) => ({
    value: String(number),
    label: `${number} ${unit}`,
  }));
const DAYS = choices([2, 3, 4, 5], "ngày");
const PEOPLE = choices([1, 2, 3, 4, 5, 6, 8, 10], "người");

/** Khung "đi đâu, mấy ngày, mấy người", bấm nút thì mở form tạo chuyến đi đã chọn sẵn ba ô này */
export function SearchBar({ cities }: { cities: City[] }) {
  const router = useRouter();

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(
      newTripHref(Object.fromEntries(new FormData(event.currentTarget))),
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl bg-white p-5 text-left shadow-2xl shadow-ink/40"
    >
      <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr_auto]">
        <Select
          name="den"
          title="Nơi đến"
          icon={MapPin}
          options={cities.map(({ slug, name }) => ({
            value: slug,
            label: name,
          }))}
          defaultValue={
            (cities.find(({ slug }) => slug === "vung-tau") ?? cities[0])?.slug
          }
        />
        <Select
          name="ngay"
          title="Mấy ngày"
          icon={CalendarDays}
          options={DAYS}
          defaultValue="2"
        />
        <Select
          name="nguoi"
          title="Mấy người"
          icon={Users}
          options={PEOPLE}
          defaultValue="4"
        />
        <button
          type="submit"
          className="btn-accent min-h-16 px-9 text-[1.06rem]"
        >
          Lên lịch
        </button>
      </div>
    </form>
  );
}
