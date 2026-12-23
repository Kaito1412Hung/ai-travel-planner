"use client";

import { CalendarDays, MapPin, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import type { CITIES } from "@/lib/places";

const DAYS = [2, 3, 4, 5];
const PEOPLE = [1, 2, 3, 4, 5, 6, 8, 10];

const FIELD =
  "flex items-center gap-3 rounded-xl border border-line px-4 py-2 text-sm text-body focus-within:border-brand";
const SELECT =
  "-ml-1 block w-full cursor-pointer bg-transparent py-0.5 text-base font-medium text-ink";

/** Khung "đi đâu, mấy ngày, mấy người". Phần tạo lịch trình chưa có nên bấm vào mới chỉ dẫn đi đăng ký */
export function SearchBar({
  loggedIn,
  destination,
  cities,
}: {
  loggedIn: boolean;
  destination?: string;
  cities: typeof CITIES;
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
        <label className={FIELD}>
          <MapPin size={21} aria-hidden className="shrink-0 text-brand" />
          <span className="grow">
            Nơi đến
            <select
              name="destination"
              defaultValue={destination ?? "vung-tau"}
              className={SELECT}
            >
              {cities.map(({ slug, name }) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              ))}
            </select>
          </span>
        </label>
        <label className={FIELD}>
          <CalendarDays size={21} aria-hidden className="shrink-0 text-brand" />
          <span className="grow">
            Mấy ngày
            <select name="days" defaultValue={2} className={SELECT}>
              {DAYS.map((days) => (
                <option key={days} value={days}>
                  {days} ngày
                </option>
              ))}
            </select>
          </span>
        </label>
        <label className={FIELD}>
          <Users size={21} aria-hidden className="shrink-0 text-brand" />
          <span className="grow">
            Mấy người
            <select name="people" defaultValue={4} className={SELECT}>
              {PEOPLE.map((people) => (
                <option key={people} value={people}>
                  {people} người
                </option>
              ))}
            </select>
          </span>
        </label>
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
