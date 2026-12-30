import { EllipsisVertical } from "lucide-react";

/** Nút ba chấm ở cuối mỗi dòng trong bảng, bấm vào thì xổ ra các việc làm được (children là link hoặc nút) */
export function RowMenu({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group flex justify-end">
      {/* popover: trình duyệt tự lo mở, đóng khi bấm ra ngoài hoặc bấm Esc */}
      <button
        type="button"
        popoverTarget={id}
        aria-label={label}
        className="grid size-10 cursor-pointer place-items-center rounded-lg text-body transition-colors group-has-[:popover-open]:bg-brand-soft group-has-[:popover-open]:text-brand hover:bg-brand-soft hover:text-brand"
      >
        <EllipsisVertical size={20} aria-hidden />
      </button>
      {/* position-area: nằm ngay dưới nút, thẳng mép phải. Sát đáy màn hình thì tự lật lên trên */}
      <div
        id={id}
        popover="auto"
        className="fixed inset-auto my-1 w-54 rounded-xl border border-line bg-white p-2 text-[0.9375rem] font-medium text-ink shadow-xl shadow-ink/15 [position-area:bottom_span-left] [position-try-fallbacks:flip-block] [position-visibility:anchors-visible] *:flex *:w-full *:cursor-pointer *:items-center *:gap-3 *:rounded-lg *:px-3.5 *:py-3 *:hover:bg-brand-soft"
      >
        {children}
      </div>
    </div>
  );
}
