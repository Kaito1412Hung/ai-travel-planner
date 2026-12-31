"use client";

import { UserRoundCog } from "lucide-react";
import { Choices } from "@/components/form/Choices";
import { TextArea } from "@/components/form/TextArea";
import { TextField } from "@/components/form/TextField";
import { apiPatch } from "@/lib/api";
import { isAdminRole, PERMISSIONS, type Role } from "@/lib/roles";
import { useApiForm } from "@/lib/use-api-form";
import { DIALOG_BODY, DIALOG_FOOTER } from "./DialogFrame";
import { RoleDialog } from "./RoleParts";

interface RoleFormProps {
  role: Role;
  onClose: () => void;
  onSaved: (name: string) => void;
}

const save = (role: Role, change: Partial<Role>) =>
  apiPatch<{ role: Role }>(`admin/roles/${role.code}`, change);

/** Hộp Sửa: tên và mô tả. Mã vai trò không đổi được vì code dựa vào nó */
export function RoleEdit({ role, onClose, onSaved }: RoleFormProps) {
  const form = useApiForm(async ({ name, note }) => {
    const saved = await save(role, {
      name: String(name),
      note: String(note),
    });
    onSaved(saved.role.name);
    return "";
  });
  return (
    <RoleDialog title="Sửa vai trò" role={role} onClose={onClose}>
      <form
        onSubmit={form.onSubmit}
        onChange={form.onChange}
        noValidate
        className="flex min-h-0 flex-col"
      >
        <div className={`${DIALOG_BODY} space-y-4`}>
          <TextField
            name="name"
            label="Tên vai trò"
            icon={UserRoundCog}
            maxLength={60}
            autoComplete="off"
            defaultValue={role.name}
            error={form.errors.name}
          />
          <TextField
            name="code"
            label="Mã vai trò"
            hint="Mã cố định, không đổi được"
            disabled
            defaultValue={role.code.toUpperCase()}
          />
          <TextArea
            name="note"
            label="Mô tả"
            maxLength={200}
            defaultValue={role.note}
            error={form.errors.note}
          />
        </div>
        <Footer form={form} onClose={onClose} />
      </form>
    </RoleDialog>
  );
}

/** Hộp Gán quyền: bấm chọn các quyền. Quản trị viên luôn đủ quyền nên chỉ để xem */
export function RolePermissions({ role, onClose, onSaved }: RoleFormProps) {
  const locked = isAdminRole(role);
  const form = useApiForm(async (_, element) => {
    const saved = await save(role, {
      permissions: new FormData(element).getAll("permissions").map(String),
    });
    onSaved(saved.role.name);
    return "";
  });
  return (
    <RoleDialog title="Gán quyền" role={role} onClose={onClose}>
      <form
        onSubmit={form.onSubmit}
        onChange={form.onChange}
        noValidate
        className="flex min-h-0 flex-col"
      >
        <div className={DIALOG_BODY}>
          <Choices
            name="permissions"
            label="Quyền được gán"
            hint={locked ? "Quản trị viên luôn có đủ quyền" : undefined}
            choices={PERMISSIONS}
            selected={role.permissions}
            many
            mark
            disabled={locked}
            className="grid-cols-2"
            error={form.errors.permissions}
          />
        </div>
        <Footer form={form} onClose={onClose} readOnly={locked} />
      </form>
    </RoleDialog>
  );
}

/** Hai nút ở chân hộp. readOnly: không có gì để lưu */
function Footer({
  form,
  onClose,
  readOnly,
}: {
  form: ReturnType<typeof useApiForm>;
  onClose: () => void;
  readOnly?: boolean;
}) {
  return (
    <div className={DIALOG_FOOTER}>
      <p role="alert" className="mr-auto text-danger empty:hidden">
        {form.message}
      </p>
      <button type="button" onClick={onClose} className="btn-outline">
        {readOnly ? "Đóng" : "Hủy"}
      </button>
      {!readOnly && (
        <button type="submit" disabled={form.pending} className="btn-primary">
          {form.pending ? "Đang lưu…" : "Lưu thay đổi"}
        </button>
      )}
    </div>
  );
}
