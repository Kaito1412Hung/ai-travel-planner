import { Search } from "lucide-react";
import { FIELD, fieldBorder } from "@/components/form/Field";

/** Dáng chung của các viên quyền */
export const CHIP =
  "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium wrap-anywhere";

/** Ô tìm quyền trong hộp nổi, gõ tới đâu lọc tới đó */
export function PermissionSearch({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <Search
        size={18}
        aria-hidden
        className="absolute top-1/2 left-4 -translate-y-1/2 text-brand"
      />
      <input
        type="search"
        aria-label="Tìm quyền"
        placeholder="Tìm quyền, ví dụ: xoá"
        maxLength={60}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        // Bấm Enter trong ô này thì đừng gửi form, vì mới chỉ đang tìm
        onKeyDown={(event) => {
          if (event.key === "Enter") event.preventDefault();
        }}
        className={`${FIELD} ${fieldBorder()} pl-11`}
      />
    </div>
  );
}

/** Khung chứa các hàng, mỗi nhóm quyền một hàng. Không còn hàng nào thì hiện empty */
export function PermissionRows({
  empty,
  children,
}: {
  /** Có chữ nghĩa là không tìm thấy gì */
  empty?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div
        hidden={Boolean(empty)}
        className="divide-y divide-line overflow-hidden rounded-xl border border-line"
      >
        {children}
      </div>
      {empty && (
        <p className="rounded-xl bg-field px-5 py-8 text-center">{empty}</p>
      )}
    </>
  );
}

/** Một nhóm: tên và số lượng bên trái, các quyền xếp cạnh nhau bên phải, hết chỗ thì xuống dòng */
export function PermissionRow({
  head,
  count,
  hidden,
  children,
}: {
  head: React.ReactNode;
  count: string;
  hidden?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div hidden={hidden} className="grid grid-cols-[10.5rem_1fr]">
      <div className="flex items-center gap-2 bg-field px-4 py-2.5">
        <div className="min-w-0 font-semibold wrap-anywhere text-ink">
          {head}
        </div>
        <span className="ml-auto text-sm tabular-nums">{count}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-4 py-2.5">
        {children}
      </div>
    </div>
  );
}
