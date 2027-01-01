"use client";

import { Luggage } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import { photoUrl } from "@/lib/places";
import { type LatestTrip, today, tripDates, tripLength } from "@/lib/trips";

/** Backend trả về nhiều nhất từng này chuyến */
const LIMIT = 5;

/** Chuyến đi mới tạo của một người, mở hộp ra mới lấy. count: tổng số chuyến, để chừa sẵn chỗ trong lúc chờ */
export function UserTrips({
  userId,
  count,
}: {
  userId: number;
  count: number;
}) {
  const [trips, setTrips] = useState<LatestTrip[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (count === 0) return;
    let closed = false; // đóng hộp trước khi có dữ liệu thì thôi
    apiGet<{ trips: LatestTrip[] }>(`admin/users/${userId}/trips`)
      .then((data) => !closed && setTrips(data.trips))
      .catch((err: Error) => !closed && setError(err.message));
    return () => {
      closed = true;
    };
  }, [userId, count]);

  if (count === 0 || trips?.length === 0)
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-field px-4 py-9">
        <span className="grid size-14 place-items-center rounded-full bg-white text-accent shadow-sm">
          <Luggage size={26} aria-hidden />
        </span>
        <p>Chưa tạo chuyến đi nào</p>
      </div>
    );
  if (error)
    return (
      <p role="alert" className="text-danger">
        {error}
      </p>
    );
  return (
    <ul className="grid grid-cols-3 gap-3.5" aria-busy={!trips}>
      {trips
        ? trips.map((trip) => <TripCard key={trip.id} trip={trip} />)
        : Array.from({ length: Math.min(count, LIMIT) }, (_, index) => (
            <li
              key={index}
              className="h-50 rounded-2xl bg-field motion-safe:animate-pulse"
            />
          ))}
    </ul>
  );
}

/** Thẻ một chuyến: ảnh điểm đến ở trên, đi ngày nào, mấy người ở dưới */
function TripCard({
  trip: { cityName, coverPhoto, startDate, endDate, people },
}: {
  trip: LatestTrip;
}) {
  return (
    <li className="overflow-hidden rounded-2xl border border-line">
      <div className="relative h-28 bg-field">
        {coverPhoto && (
          <Image
            src={photoUrl(coverPhoto)}
            alt=""
            fill
            sizes="260px"
            className="object-cover"
          />
        )}
        <Stage startDate={startDate} endDate={endDate} />
      </div>
      <div className="px-4 py-3">
        <p className="truncate text-lg leading-snug font-semibold text-ink">
          {cityName}
        </p>
        <p className="mt-0.5 truncate text-sm">
          {tripDates(startDate, endDate)}
        </p>
        <p className="truncate text-sm">
          {tripLength(startDate, endDate)} · {people} người
        </p>
      </div>
    </li>
  );
}

/** Ngày dạng 2027-01-10 nên so sánh như so chữ được */
function Stage({
  startDate,
  endDate,
}: Pick<LatestTrip, "startDate" | "endDate">) {
  const now = today();
  const [text, color] =
    now < startDate
      ? ["Sắp đi", "text-brand"]
      : now > endDate
        ? ["Đã đi", "text-body"]
        : ["Đang đi", "text-green"];
  return (
    <span
      className={`absolute top-2.5 left-2.5 rounded-full bg-white px-3 py-0.5 text-sm font-semibold shadow-sm ${color}`}
    >
      {text}
    </span>
  );
}
