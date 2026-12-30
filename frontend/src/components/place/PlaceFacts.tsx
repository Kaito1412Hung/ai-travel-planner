import { CalendarDays, Clock, DoorOpen, MapPin, Ticket } from "lucide-react";
import Link from "next/link";
import { openHours, type Place } from "@/lib/places";
import { newTripHref } from "@/lib/trips";

/** Khung trắng đè lên mép dưới của ảnh: thông tin cần biết trước khi đi */
export function PlaceFacts({ place }: { place: Place }) {
  const hours = openHours(place);
  const facts = [
    { icon: CalendarDays, label: "Nên đi lúc", value: place.best },
    { icon: Clock, label: "Chơi khoảng", value: place.stay },
    { icon: Ticket, label: "Giá vé", value: place.ticket },
    // Chưa rõ giờ mở cửa thì hiện khu vực. Khu vực còn nằm dưới bản đồ nên không mất
    hours
      ? { icon: DoorOpen, label: "Giờ mở cửa", value: hours }
      : { icon: MapPin, label: "Khu vực", value: place.area },
  ];
  return (
    <div className="relative -mt-14.5 flex flex-wrap items-center gap-6 rounded-2xl bg-white px-7 py-6.5 shadow-2xl shadow-ink/20 md:flex-nowrap">
      <dl className="grid grow gap-6 sm:grid-cols-2 md:grid-cols-4">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex gap-3">
            <Icon
              size={21}
              aria-hidden
              className="mt-0.5 shrink-0 text-brand"
            />
            <div>
              <dt className="text-sm">{label}</dt>
              <dd className="leading-snug font-semibold text-ink">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
      <Link
        href={newTripHref({ den: place.city })}
        className="btn-accent whitespace-nowrap"
      >
        Lên lịch trình
      </Link>
    </div>
  );
}
