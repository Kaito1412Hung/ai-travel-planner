"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Cover } from "@/components/profile/Cover";

/** Phần giữa của hộp. Màn hình thấp quá thì chỉ phần này cuộn */
export const DIALOG_BODY =
  "min-h-0 overflow-y-auto px-7 py-5 [scrollbar-width:thin]";
/** Chân hộp, chỗ để nút */
export const DIALOG_FOOTER =
  "flex shrink-0 items-center justify-end gap-3 border-t border-line bg-field px-7 py-4";

/** Vỏ của mọi hộp nổi: hiện lên là mở ngay, đóng thì chạy onClose để nơi gọi gỡ nó đi. Đầu hộp phải là nền tối vì nút đóng màu trắng */
export function DialogShell({
  title,
  wide,
  onClose,
  children,
}: {
  title: string;
  wide?: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      className={`m-auto max-h-[calc(100dvh-1.5rem)] w-full ${wide ? "max-w-2xl" : "max-w-xl"} flex-col overflow-hidden rounded-3xl text-body shadow-2xl backdrop:bg-ink/60 open:flex motion-safe:transition motion-safe:duration-200 motion-safe:starting:open:translate-y-3 motion-safe:starting:open:opacity-0`}
    >
      {children}
      {/* Để cuối cùng, vì hộp mở ra sẽ đặt con trỏ vào chỗ bấm được đầu tiên */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng hộp"
        className="absolute top-3.5 right-4 grid size-9 cursor-pointer place-items-center rounded-full bg-ink/45 text-white transition-colors hover:bg-ink/75"
      >
        <X size={18} aria-hidden />
      </button>
    </dialog>
  );
}

/** Hộp có ảnh bìa, hàng giới thiệu (head) nằm đè mép ảnh. Dành cho người dùng, vai trò */
export function DialogFrame({
  title,
  wide,
  head,
  onClose,
  children,
}: {
  title: string;
  wide?: boolean;
  head: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <DialogShell title={title} wide={wide} onClose={onClose}>
      <div className="relative h-26 shrink-0 bg-ink">
        <Cover sizes="672px" />
        <div className="absolute inset-0 bg-linear-to-r from-ink/70 via-ink/25 to-transparent" />
        <h2 className="absolute top-4.5 left-7 text-lg text-white">{title}</h2>
      </div>
      <div className="relative -mt-7 flex shrink-0 items-end gap-4 px-7">
        {head}
      </div>
      {children}
    </DialogShell>
  );
}
