"use client";

import {
  Hash,
  type LucideIcon,
  NotebookPen,
  Plus,
  Tag,
  WandSparkles,
} from "lucide-react";
import { useState } from "react";
import { TextArea } from "@/components/form/TextArea";
import { TextField } from "@/components/form/TextField";
import { apiPatch, apiPost } from "@/lib/api";
import { suggestCode } from "@/lib/permissions";
import { useApiForm } from "@/lib/use-api-form";
import { DIALOG_BODY, DIALOG_FOOTER, DialogShell } from "./DialogFrame";
import { FormFooter } from "./FormFooter";
import { TicketHead } from "./TicketHead";

interface CatalogItem {
  code: string;
  name: string;
  note: string;
}

/** Hộp Thêm một mục của danh mục, có item thì là hộp Sửa, thêm viewing là hộp Xem chi tiết. Gõ tên thì mã tự đặt theo, gõ gì cũng hiện lên tấm vé ở đầu hộp */
export function CatalogForm({
  noun,
  icon,
  tone,
  path,
  example,
  notePlaceholder,
  width = "max-w-2xl",
  item,
  viewing = false,
  more,
  onClose,
  onSaved,
}: {
  /** Tên gọi trong câu chữ của hộp: "quyền", "vai trò" */
  noun: string;
  icon: LucideIcon;
  tone: "accent" | "brand";
  /** Địa chỉ API, ví dụ "admin/permissions" */
  path: string;
  /** Tên mẫu hiện mờ trong ô, mã mẫu cũng đặt theo tên này */
  example: string;
  notePlaceholder: string;
  width?: string;
  item?: CatalogItem;
  /** Chỉ để xem: các ô bị khoá, chân hộp chỉ có nút Đóng */
  viewing?: boolean;
  /** Phần riêng của từng danh mục. read: lấy dữ liệu của phần đó lúc gửi */
  more?: {
    /** Nằm dưới ô Mã, nhận tên đang gõ */
    afterCode?: (
      name: string,
      errors: Record<string, string>,
    ) => React.ReactNode;
    /** Nằm dưới ô Mô tả, có thì Tên và Mã đứng chung một hàng cho đỡ dài */
    afterNote?: (errors: Record<string, string>) => React.ReactNode;
    read: (data: FormData) => object;
  };
  onClose: () => void;
  onSaved?: (message: string) => void;
}) {
  const [name, setName] = useState(item?.name ?? "");
  const [code, setCode] = useState(item?.code ?? "");
  const [note, setNote] = useState(item?.note ?? "");
  const [ownCode, setOwnCode] = useState(false); // tự gõ mã rồi thì đổi tên không đổi mã theo nữa
  const form = useApiForm(async (_, element) => {
    const data = { name, note, ...more?.read(new FormData(element)) };
    if (item) {
      await apiPatch(`${path}/${item.code}`, data);
      onSaved?.(`Đã lưu ${name.trim()}`);
    } else {
      await apiPost(path, { ...data, code });
      onSaved?.(`Đã thêm ${name.trim()}`);
    }
    return "";
  });

  function followName(value: string) {
    setCode(suggestCode(value));
    setOwnCode(false);
    form.clearErrors("code");
  }

  function rename(value: string) {
    setName(value);
    if (!item && !ownCode) followName(value);
  }

  const title = `${viewing ? "Chi tiết" : item ? "Sửa" : "Thêm"} ${noun}`;

  return (
    <DialogShell title={title} width={width} onClose={onClose}>
      <TicketHead
        title={title}
        icon={icon}
        tone={tone}
        codeLabel={`Mã ${noun}`}
        name={name.trim()}
        code={code.trim()}
        note={note.trim()}
      />
      <form
        onSubmit={form.onSubmit}
        onChange={form.onChange}
        noValidate
        className="flex min-h-0 flex-col"
      >
        <div className={`${DIALOG_BODY} space-y-4.5`}>
          <div
            className={
              more?.afterNote ? "grid grid-cols-2 gap-4" : "space-y-4.5"
            }
          >
            <TextField
              name="name"
              label={`Tên ${noun}`}
              icon={Tag}
              iconColor="bg-accent/10 text-accent"
              maxLength={60}
              autoComplete="off"
              placeholder={`Ví dụ: ${example}`}
              disabled={viewing}
              value={name}
              onChange={(event) => rename(event.target.value)}
              error={form.errors.name}
            />
            <TextField
              name="code"
              label={`Mã ${noun}`}
              hint={item && !viewing ? "Mã cố định, không đổi được" : undefined}
              icon={Hash}
              iconColor="bg-sky/10 text-sky"
              maxLength={30}
              autoComplete="off"
              placeholder={suggestCode(example)}
              disabled={Boolean(item)}
              value={code.toUpperCase()}
              onChange={(event) => {
                setCode(event.target.value);
                setOwnCode(event.target.value !== "");
              }}
              error={form.errors.code}
              end={
                ownCode && (
                  <button
                    type="button"
                    onClick={() => followName(name)}
                    className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-brand-soft px-2.5 py-1 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    <WandSparkles size={14} aria-hidden />
                    Đặt theo tên
                  </button>
                )
              }
            />
          </div>
          {more?.afterCode?.(name, form.errors)}
          <TextArea
            name="note"
            label="Mô tả"
            icon={NotebookPen}
            iconColor="bg-violet/10 text-violet"
            maxLength={200}
            placeholder={viewing ? "Chưa có mô tả" : notePlaceholder}
            disabled={viewing}
            count={!viewing}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            error={form.errors.note}
          />
          {more?.afterNote?.(form.errors)}
        </div>
        {viewing ? (
          <div className={DIALOG_FOOTER}>
            <button type="button" onClick={onClose} className="btn-outline">
              Đóng
            </button>
          </div>
        ) : (
          <FormFooter
            form={form}
            onClose={onClose}
            button={
              item ? (
                "Lưu thay đổi"
              ) : (
                <>
                  <Plus size={18} aria-hidden />
                  {title}
                </>
              )
            }
          />
        )}
      </form>
    </DialogShell>
  );
}
