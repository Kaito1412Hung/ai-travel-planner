"use client";

import { CalendarDays, MapPin, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { Select } from "@/components/form/Select";
import type { City } from "@/lib/places";

const choices = (numbers: number[], unit: string) =>
  numbers.map((number) => ({
    value: String(number),
    label: `${number} ${unit}`,
  }));
const DAYS = choices([2, 3, 4, 5], "ngày");
const PEOPLE = choices([1, 2, 3, 4, 5, 6, 8, 10], "người");

/** Khung "đi đâu, mấy ngày, mấy người". Phần tạo lịch trình chưa có nên bấm vào mới chỉ dẫn đi đăng ký */
export function SearchBar({
  loggedIn,
  destination,
  cities,
}: {
  loggedIn: boolean;
  destination?: string;
  cities: City[];
}) {
  const router = useRouter();
  const [notice, setNotice] = useState(false);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loggedIn) setNotice(true);
    else router.push("/dang-ky");
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl bg-white p-5 text-left shadow-2xl shadow-ink/40"
    >
      <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr_auto]">
        <Select
          name="destination"
          title="Nơi đến"
          icon={MapPin}
          options={cities.map(({ slug, name }) => ({
            value: slug,
            label: name,
          }))}
          defaultValue={
            destination ??
            (cities.find(({ slug }) => slug === "vung-tau") ?? cities[0])?.slug
          }
        />
        <Select
          name="days"
          title="Mấy ngày"
          icon={CalendarDays}
          options={DAYS}
          defaultValue="2"
        />
        <Select
          name="people"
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
      <p
        role="status"
        className={notice ? "mt-4 text-center font-medium text-ink" : ""}
      >
        {notice && "Phần lên lịch đang được xây dựng, bạn quay lại sau nhé."}
      </p>
    </form>
  );
}
