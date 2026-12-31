/** Dáng chung của mọi ô nhập. Thêm viền bằng fieldBorder() */
export const FIELD =
  "w-full rounded-xl border bg-white px-4 py-3 text-[1.03rem] text-ink transition-shadow outline-none placeholder:text-body/60 autofill:shadow-[inset_0_0_0_99px_white] focus:border-brand focus:ring-3 focus:ring-brand/15 disabled:bg-field disabled:text-body";

/** Icon trong ô vuông màu nhạt ở đầu ô nhập, đang gõ thì sáng lên. Ghép thêm màu, ví dụ "bg-accent/10 text-accent" */
export const ICON_TILE =
  "pointer-events-none absolute left-2 grid size-8 place-items-center rounded-lg transition-colors group-focus-within:bg-brand group-focus-within:text-white";
/** Ô nhập đi cùng ICON_TILE: cao hơn, chừa chỗ bên trái. Có ! vì khu quản trị đặt sẵn chiều cao */
export const TILE_FIELD = "py-3! pl-13";

export const fieldBorder = (error?: string) =>
  error ? "border-danger" : "border-line enabled:hover:border-body/50";

/** Nhãn đậm phía trên, ô nhập ở giữa, dòng ghi chú hoặc báo lỗi bên dưới */
export function Field({
  name,
  label,
  hideLabel,
  hint,
  error,
  children,
}: {
  name: string;
  label: string;
  /** Tiêu đề phía trên đã ghi tên rồi: giấu nhãn đi, máy đọc màn hình vẫn đọc được */
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className={hideLabel ? "sr-only" : "mb-2 block font-semibold text-ink"}
      >
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p
          id={`${name}-note`}
          className={`mt-1.5 text-sm ${error ? "text-danger" : ""}`}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
