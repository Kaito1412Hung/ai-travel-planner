"use client";

import { UserRoundCog } from "lucide-react";
import { TextArea } from "@/components/form/TextArea";
import { TextField } from "@/components/form/TextField";
import { apiPatch } from "@/lib/api";
import type { Permission } from "@/lib/permissions";
import { isAdminRole, type Role } from "@/lib/roles";
import { useApiForm } from "@/lib/use-api-form";
import { DIALOG_BODY } from "./DialogFrame";
import { FormFooter } from "./FormFooter";
import { PermissionGroups } from "./PermissionGroups";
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
        <FormFooter form={form} onClose={onClose} />
      </form>
    </RoleDialog>
  );
}

/** Hộp Gán quyền: bấm chọn các quyền, chia theo nhóm. Quản trị viên luôn đủ quyền nên chỉ để xem */
export function RolePermissions({
  role,
  permissions,
  onClose,
  onSaved,
}: RoleFormProps & { permissions: Permission[] }) {
  const locked = isAdminRole(role);
  const form = useApiForm(async (_, element) => {
    const saved = await save(role, {
      permissions: new FormData(element).getAll("permissions").map(String),
    });
    onSaved(saved.role.name);
    return "";
  });
  return (
    <RoleDialog title="Gán quyền" wide role={role} onClose={onClose}>
      <form
        onSubmit={form.onSubmit}
        onChange={form.onChange}
        noValidate
        className="flex min-h-0 flex-col"
      >
        <div className={DIALOG_BODY}>
          <PermissionGroups
            permissions={permissions}
            selected={role.permissions}
            locked={locked}
          />
          {form.errors.permissions && (
            <p className="mt-3 text-sm text-danger">
              {form.errors.permissions}
            </p>
          )}
        </div>
        <FormFooter form={form} onClose={onClose} readOnly={locked} />
      </form>
    </RoleDialog>
  );
}
