"use client";

import { Hash, NotebookPen, Plus, Tag, WandSparkles } from "lucide-react";
import { useState } from "react";
import { TextArea } from "@/components/form/TextArea";
import { TextField } from "@/components/form/TextField";
import { apiPatch, apiPost } from "@/lib/api";
import { type Permission, suggestCode } from "@/lib/permissions";
import { useApiForm } from "@/lib/use-api-form";
import { DIALOG_BODY, DialogShell } from "./DialogFrame";
import { FormFooter } from "./FormFooter";
import { PermissionPass } from "./PermissionPass";

/** Hộp Thêm quyền, có permission thì là hộp Sửa. Gõ tên thì mã tự đặt theo, gõ gì cũng hiện lên tấm vé ở đầu hộp */
export function PermissionForm({
  permission,
  onClose,
  onSaved,
}: {
  permission?: Permission;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [name, setName] = useState(permission?.name ?? "");
  const [code, setCode] = useState(permission?.code ?? "");
  const [note, setNote] = useState(permission?.note ?? "");
  const [ownCode, setOwnCode] = useState(false); // tự gõ mã rồi thì đổi tên không đổi mã theo nữa
  const form = useApiForm(async () => {
    const data = { name, note };
    if (permission) {
      await apiPatch(`admin/permissions/${permission.code}`, data);
      onSaved(`Đã lưu ${name.trim()}`);
    } else {
      await apiPost("admin/permissions", { ...data, code });
      onSaved(`Đã thêm ${name.trim()}`);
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
    if (!permission && !ownCode) followName(value);
  }

  const title = permission ? "Sửa quyền" : "Thêm quyền";

  return (
    <DialogShell title={title} wide onClose={onClose}>
      <PermissionPass
        title={title}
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
          <TextField
            name="name"
            label="Tên quyền"
            icon={Tag}
            iconColor="bg-accent/10 text-accent"
            maxLength={60}
            autoComplete="off"
            placeholder="Ví dụ: Quản lý bài viết"
            value={name}
            onChange={(event) => rename(event.target.value)}
            error={form.errors.name}
          />
          <TextField
            name="code"
            label="Mã quyền"
            hint={permission && "Mã cố định, không đổi được"}
            icon={Hash}
            iconColor="bg-sky/10 text-sky"
            maxLength={30}
            autoComplete="off"
            placeholder="QUAN_LY_BAI_VIET"
            disabled={Boolean(permission)}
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
          <TextArea
            name="note"
            label="Mô tả"
            icon={NotebookPen}
            iconColor="bg-violet/10 text-violet"
            maxLength={200}
            placeholder="Quyền này cho làm gì"
            count
            value={note}
            onChange={(event) => setNote(event.target.value)}
            error={form.errors.note}
          />
        </div>
        <FormFooter
          form={form}
          onClose={onClose}
          button={
            permission ? (
              "Lưu thay đổi"
            ) : (
              <>
                <Plus size={18} aria-hidden />
                Thêm quyền
              </>
            )
          }
        />
      </form>
    </DialogShell>
  );
}
