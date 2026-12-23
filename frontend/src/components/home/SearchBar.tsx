"use client";

import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { DESTINATIONS } from "@/lib/destinations";

const DAYS = [2, 3, 4, 5];
const PEOPLE = [1, 2, 3, 4, 5, 6, 8, 10];

const FIELD = "block px-4 py-2.5 text-sm text-body md:px-5";
const SELECT =
  "-ml-1 block w-full cursor-pointer bg-transparent py-0.5 text-base font-medium text-ink";

/** Khung "đi đâu, mấy ngày, mấy người". Phần tạo lịch trình chưa có nên bấm vào mới chỉ dẫn đi đăng ký */
export function SearchBar({
  loggedIn,
  destination,
}: {
  loggedIn: boolean;
  destination?: string;
}) {
  const router = useRouter();
  const [notice, setNotice] = useState(false);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loggedIn) setNotice(true);
    else router.push("/dang-ky");
  }

  return (
    <form onSubmit={submit}>
      <div className="grid grid-cols-2 rounded-2xl bg-white p-2.5 shadow-xl shadow-ink/15 md:grid-cols-[1.4fr_1fr_1fr_auto]">
        <label
          className={`${FIELD} col-span-2 border-b border-line md:col-span-1 md:border-r md:border-b-0`}
        >
          Nơi đến
          <select
            name="destination"
            defaultValue={destination ?? "vung-tau"}
            className={SELECT}
          >
            {DESTINATIONS.map(({ slug, name }) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className={`${FIELD} border-r border-line`}>
          Mấy ngày
          <select name="days" defaultValue={2} className={SELECT}>
            {DAYS.map((days) => (
              <option key={days} value={days}>
                {days} ngày
              </option>
            ))}
          </select>
        </label>
        <label className={`${FIELD} border-line md:border-r`}>
          Mấy người
          <select name="people" defaultValue={4} className={SELECT}>
            {PEOPLE.map((people) => (
              <option key={people} value={people}>
                {people} người
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="btn-primary col-span-2 mt-2 min-h-14 px-8 md:col-span-1 md:mt-0 md:ml-2.5"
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
