import type { useApiForm } from "@/lib/use-api-form";
import { DIALOG_FOOTER } from "./DialogFrame";

/** Hai nút ở chân hộp nổi có form */
export function FormFooter({
  form,
  onClose,
  button = "Lưu thay đổi",
}: {
  form: ReturnType<typeof useApiForm>;
  onClose: () => void;
  button?: React.ReactNode;
}) {
  return (
    <div className={DIALOG_FOOTER}>
      <p role="alert" className="mr-auto text-danger empty:hidden">
        {form.message}
      </p>
      <button type="button" onClick={onClose} className="btn-outline">
        Hủy
      </button>
      <button
        type="submit"
        disabled={form.pending}
        className="btn-primary gap-1.5"
      >
        {form.pending ? "Đang lưu…" : button}
      </button>
    </div>
  );
}
