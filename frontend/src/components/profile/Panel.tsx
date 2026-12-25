import { CircleCheck } from "lucide-react";
import type { useApiForm } from "@/lib/use-api-form";

/** Khung trắng bên phải trang Hồ sơ: tiêu đề, các ô nhập, nút lưu ở cuối */
export function Panel({
  title,
  note,
  button,
  form,
  children,
}: {
  title: string;
  note: string;
  button: string;
  form: ReturnType<typeof useApiForm>;
  children: React.ReactNode;
}) {
  return (
    <form
      onSubmit={form.onSubmit}
      onChange={form.onChange}
      method="post"
      noValidate
      className="rounded-2xl border border-line bg-white"
    >
      <div className="border-b border-line px-8 py-6">
        <h1 className="text-2xl">{title}</h1>
        <p className="mt-1">{note}</p>
      </div>
      <div className="space-y-6 px-8 py-7">{children}</div>
      <div className="flex items-center justify-end gap-5 rounded-b-2xl border-t border-line bg-field px-8 py-4.5">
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
    </form>
  );
}
