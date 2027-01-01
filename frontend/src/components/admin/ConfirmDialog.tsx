import type { RefObject } from "react";

/** Hộp hỏi lại trước khi làm việc quan trọng. Mở bằng ref.current.showModal(), bấm Esc hoặc Hủy là đóng */
export function ConfirmDialog({
  ref,
  title,
  note,
  button,
  danger = false,
  pending,
  error,
  onConfirm,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  title: string;
  note: string;
  button: string;
  /** Nút đỏ, dành cho việc không lấy lại được */
  danger?: boolean;
  pending: boolean;
  error: string;
  /** Không có nghĩa là không làm được, hộp chỉ để giải thích */
  onConfirm?: () => void;
}) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      className="m-auto w-full max-w-md rounded-3xl p-7 text-body backdrop:bg-ink/60"
    >
      <h2 id="confirm-title" className="text-xl wrap-anywhere">
        {title}
      </h2>
      <p className="mt-2">{note}</p>
      <p role="alert" className="mt-2 text-danger empty:hidden">
        {error}
      </p>
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="btn-outline"
        >
          {onConfirm ? "Hủy" : "Đóng"}
        </button>
        {onConfirm && (
          <button
            type="button"
            onClick={onConfirm}
            disabled={pending}
            className={danger ? "btn-danger" : "btn-primary"}
          >
            {pending ? "Đang làm…" : button}
          </button>
        )}
      </div>
    </dialog>
  );
}
