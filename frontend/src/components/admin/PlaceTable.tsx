"use client";

import { CircleCheck, ExternalLink, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { apiDelete } from "@/lib/api";
import { type PlaceSummary, photoUrl, placeHref, typeName } from "@/lib/places";
import { ConfirmDialog } from "./ConfirmDialog";

/** Bảng địa điểm, footer là phần chuyển trang. Bấm tên hoặc nút Sửa là mở form, nút Xoá thì hỏi lại trước */
export function PlaceTable({
  places,
  footer,
}: {
  places: PlaceSummary[];
  footer: React.ReactNode;
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<PlaceSummary | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  function ask(place: PlaceSummary) {
    setTarget(place);
    setError("");
    setDone("");
    dialog.current?.showModal();
  }

  async function remove() {
    if (!target) return;
    setPending(true);
    setError("");
    try {
      await apiDelete(`admin/places/${target.slug}`);
      setDone(`Đã xoá ${target.name}`);
      dialog.current?.close();
      router.refresh(); // server lấy lại danh sách mới
    } catch (err) {
      setError((err as Error).message);
    }
    setPending(false);
  }

  return (
    <>
      <p
        role="status"
        className="mb-2.5 flex items-center gap-1.5 font-medium text-brand empty:hidden"
      >
        {done && (
          <>
            <CircleCheck size={18} aria-hidden />
            {done}
          </>
        )}
      </p>
      {places.length === 0 ? (
        <p className="rounded-2xl border border-line bg-white py-16 text-center text-lg">
          Không tìm thấy địa điểm nào. Thử từ khác hoặc bỏ bớt bộ lọc nhé.
        </p>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="overflow-x-auto">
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
                          <button
                            type="button"
                            onClick={() => ask(place)}
                            aria-label={`Xoá ${place.name}`}
                            className="flex cursor-pointer items-center gap-1.5 text-danger underline-offset-4 hover:underline"
                          >
                            <Trash2 size={16} aria-hidden />
                            Xoá
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {footer}
        </div>
      )}
      <ConfirmDialog
        ref={dialog}
        title={`Xoá ${target?.name}?`}
        note={`Địa điểm này ở ${target?.cityName} sẽ mất hẳn trên web, không lấy lại được.`}
        button="Xoá"
        danger
        pending={pending}
        error={error}
        onConfirm={remove}
      />
    </>
  );
}
