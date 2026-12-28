import { CalendarDays, Users } from "lucide-react";
import Image from "next/image";
import { photoUrl } from "@/lib/places";
import { type Trip, tripDates, tripLength } from "@/lib/trips";

/** Thẻ một chuyến đi. Form tạo chuyến cũng dùng để xem trước, lúc đó có thể chưa có ngày */
export function TripCard({
  trip: { name, cityName, coverPhoto, startDate, endDate, people },
}: {
  trip: Omit<Trip, "id" | "city" | "note">;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative h-50 bg-brand-soft">
        {coverPhoto && (
          <Image
            src={photoUrl(coverPhoto)}
            alt=""
            fill
            sizes="(min-width: 768px) 400px, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="px-5 pt-4 pb-5">
        <p className="text-sm">{cityName || "Chưa chọn điểm đến"}</p>
        <h3 className="mt-0.5 text-lg wrap-anywhere">{name}</h3>
        <p className="mt-3 flex items-center gap-2.5">
          <CalendarDays size={18} aria-hidden className="shrink-0 text-brand" />
          {startDate && endDate
            ? tripDates(startDate, endDate)
            : "Chưa chọn ngày"}
        </p>
        <p className="mt-1.5 flex items-center gap-2.5">
          <Users size={18} aria-hidden className="shrink-0 text-brand" />
          {people} người
          {startDate && endDate && ` · ${tripLength(startDate, endDate)}`}
        </p>
      </div>
    </div>
  );
}
