"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import { photoUrl } from "@/lib/places";
import { type LatestTrip, today, tripDates } from "@/lib/trips";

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
      <p className="rounded-xl bg-field px-4 py-6 text-center">
        Chưa tạo chuyến đi nào
      </p>
    );
  if (error)
    return (
      <p role="alert" className="text-danger">
        {error}
      </p>
    );
  return (
    <ul className="space-y-2.5" aria-busy={!trips}>
      {trips
        ? trips.map((trip) => <TripRow key={trip.id} trip={trip} />)
        : Array.from({ length: Math.min(count, LIMIT) }, (_, index) => (
            <li
              key={index}
              className="h-14 rounded-xl bg-field motion-safe:animate-pulse"
            />
          ))}
    </ul>
  );
}

function TripRow({
  trip: { cityName, coverPhoto, startDate, endDate, people },
}: {
  trip: LatestTrip;
}) {
  return (
    <li className="flex h-14 items-center gap-3.5">
      <span className="relative h-full w-20 shrink-0 overflow-hidden rounded-xl bg-field">
        {coverPhoto && (
          <Image
            src={photoUrl(coverPhoto)}
            alt=""
            fill
            sizes="80px"
            className="object-cover"
          />
        )}
      </span>
      <div className="min-w-0 grow">
        <p className="truncate font-semibold text-ink">{cityName}</p>
        <p className="truncate text-sm">
          {tripDates(startDate, endDate)} · {people} người
        </p>
      </div>
      <Stage startDate={startDate} endDate={endDate} />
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
      ? ["Sắp đi", "bg-brand-soft text-brand"]
      : now > endDate
        ? ["Đã đi", "bg-field text-body"]
        : ["Đang đi", "bg-green/12 text-green"];
  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-0.5 text-sm font-semibold ${color}`}
    >
      {text}
    </span>
  );
}
