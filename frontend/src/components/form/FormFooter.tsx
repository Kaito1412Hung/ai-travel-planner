import { CircleCheck } from "lucide-react";
import type { useApiForm } from "@/lib/use-api-form";

/** Hàng cuối của form: câu báo đã lưu hoặc lỗi chung, rồi tới nút lưu */
export function FormFooter({
  form,
  button,
  className,
}: {
  form: ReturnType<typeof useApiForm>;
  button: string;
  className: string;
}) {
  return (
    <div
      className={`flex items-center justify-end gap-5 border-line bg-field px-8 py-4.5 ${className}`}
    >
      <p
        role="status"
        className="flex items-center gap-1.5 font-medium text-brand"
      >
        {form.done && (
          <>
            <CircleCheck size={18} aria-hidden />
            {form.done}
          </>
        )}
      </p>
      <p role="alert" className="text-danger empty:hidden">
        {form.message}
      </p>
      <button type="submit" disabled={form.pending} className="btn-accent">
        {form.pending ? "Đang lưu…" : button}
      </button>
    </div>
  );
}
