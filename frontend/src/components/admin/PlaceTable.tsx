import { ExternalLink, Pencil } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type PlaceSummary, photoUrl, placeHref, typeName } from "@/lib/places";

/** Bảng địa điểm, bấm tên hoặc nút Sửa là mở form */
export function PlaceTable({ places }: { places: PlaceSummary[] }) {
  if (places.length === 0)
    return (
      <p className="rounded-2xl border border-line py-16 text-center text-lg">
        Không tìm thấy địa điểm nào. Thử từ khác hoặc bỏ bớt bộ lọc nhé.
      </p>
    );
  return (
    <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full text-left">
        <thead className="bg-field text-sm text-ink">
          <tr>
            {["Địa điểm", "Điểm đến", "Loại"].map((title) => (
              <th key={title} className="px-5 py-3 font-semibold">
                {title}
              </th>
            ))}
            <th className="px-5 py-3">
              <span className="sr-only">Việc cần làm</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {places.map((place) => {
            const editHref = `/quan-ly/dia-diem/${place.slug}`;
            return (
              <tr
                key={place.slug}
                className="border-t border-line transition-colors hover:bg-field/60"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-4">
                    <span className="relative h-13 w-18 shrink-0 overflow-hidden rounded-lg bg-field">
                      <Image
                        src={photoUrl(place.photo)}
                        alt=""
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                    </span>
                    <div className="min-w-0 wrap-anywhere">
                      <Link
                        href={editHref}
                        className="font-medium text-ink underline-offset-4 hover:underline"
                      >
                        {place.name}
                      </Link>
                      <p className="text-sm">{place.note}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 whitespace-nowrap">
                  {place.cityName}
                </td>
                <td className="px-5 py-3">
                  <span className="rounded-full bg-brand-soft px-3 py-1 text-sm font-medium whitespace-nowrap text-ink">
                    {typeName(place.type)}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-5 font-semibold whitespace-nowrap text-brand">
                    <Link
                      href={editHref}
                      aria-label={`Sửa ${place.name}`}
                      className="flex items-center gap-1.5 underline-offset-4 hover:underline"
                    >
                      <Pencil size={16} aria-hidden />
                      Sửa
                    </Link>
                    <Link
                      href={placeHref(place)}
                      aria-label={`Xem ${place.name} trên web`}
                      className="flex items-center gap-1.5 underline-offset-4 hover:underline"
                    >
                      <ExternalLink size={16} aria-hidden />
                      Xem
                    </Link>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
