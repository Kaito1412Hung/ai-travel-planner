"use client";

import {
  CircleCheck,
  IdCard,
  KeyRound,
  Lock,
  Mail,
  Plus,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { Choices } from "@/components/form/Choices";
import { Field } from "@/components/form/Field";
import { Select } from "@/components/form/Select";
import { TextField } from "@/components/form/TextField";
import { apiPatch, apiPost } from "@/lib/api";
import { randomPassword } from "@/lib/password";
import type { Role } from "@/lib/roles";
import type { Account } from "@/lib/session";
import { useApiForm } from "@/lib/use-api-form";
import { PasswordStrength } from "./PasswordStrength";
import { DIALOG_BODY, DIALOG_FOOTER } from "./DialogFrame";
import { PermissionCount } from "./RoleParts";
import { UserDialog } from "./UserDialog";

const STATUSES = [
  {
    value: "active",
    label: "Hoạt động",
    icon: CircleCheck,
    tone: "green" as const,
  },
  { value: "locked", label: "Khoá", icon: Lock, tone: "danger" as const },
];

/** Người chưa có tài khoản, để tấm vé ở hộp Thêm trống lúc đầu */
const NOBODY: Account = {
  id: 0,
  name: "",
  email: "",
  avatarUrl: "",
  role: "user",
  roleName: "",
  createdAt: "",
  lockedAt: null,
};

/** Hộp Thêm người dùng, có user thì là hộp Sửa. isMe: vai trò, trạng thái của chính mình chỉ để xem, mật khẩu thì đổi ở Hồ sơ */
export function UserForm({
  user: editing,
  roles,
  isMe = false,
  onClose,
  onSaved,
}: {
  user?: Account;
  roles: Role[];
  isMe?: boolean;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const user = editing ?? NOBODY;
  // Ô nào không có trong form (undefined) thì không gửi, backend giữ nguyên
  const form = useApiForm(async ({ name, email, role, status, password }) => {
    if (!editing) {
      const added = await apiPost<{ user: Account }>("admin/users", {
        name,
        email,
        role,
        password,
      });
      onSaved(`Đã thêm ${added.user.name}`);
      return "";
    }
    const saved = await apiPatch<{ user: Account }>(`admin/users/${user.id}`, {
      name,
      email,
      role,
      locked: status && status === "locked",
      password: password || undefined,
    });
    onSaved(`Đã lưu ${saved.user.name}`);
    return "";
  });
  const { errors } = form;
  const [preview, setPreview] = useState(user);
  const [password, setPassword] = useState("");
  const changes = [
    preview.name !== user.name,
    preview.email !== user.email,
    preview.role !== user.role,
    Boolean(preview.lockedAt) !== Boolean(user.lockedAt),
    password !== "",
  ].filter(Boolean).length;

  /** Gõ tới đâu thì phần đầu hộp đổi theo tới đó, chưa lưu */
  function showPreview(event: FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    setPreview({
      ...user,
      name: text("name") || user.name,
      email: text("email") || user.email,
      role: isMe ? user.role : text("role"),
      lockedAt:
        text("status") === "locked"
          ? (user.lockedAt ?? new Date().toISOString())
          : null,
    });
  }

  return (
    <UserDialog
      title={editing ? "Sửa người dùng" : "Thêm người dùng"}
      user={preview}
      onClose={onClose}
    >
      <form
        onSubmit={form.onSubmit}
        onChange={(event) => {
          form.onChange(event);
          showPreview(event);
        }}
        noValidate
        className="flex min-h-0 flex-col"
      >
        <div className={`${DIALOG_BODY} space-y-4`}>
          <TextField
            name="name"
            label="Họ tên"
            icon={UserRound}
            iconColor="bg-accent/10 text-accent"
            maxLength={100}
            autoComplete="off"
            placeholder="Nguyễn Văn A"
            defaultValue={user.name}
            error={errors.name}
          />
          <TextField
            name="email"
            type="email"
            label="Email"
            icon={Mail}
            iconColor="bg-sky/10 text-sky"
            maxLength={255}
            autoComplete="off"
            placeholder="ten@email.com"
            defaultValue={user.email}
            error={errors.email}
          />
          <Field
            name="role-pick"
            label="Vai trò"
            hint={isMe ? "Bạn không tự đổi của mình được" : undefined}
            error={errors.role}
          >
            <Select
              id="role-pick"
              name="role"
              icon={IdCard}
              iconColor="bg-brand/10 text-brand"
              // Lấy từ danh mục Vai trò
              options={roles.map((role) => ({
                value: role.code,
                label: role.name,
                tag: <PermissionCount role={role} small />,
              }))}
              defaultValue={user.role}
              disabled={isMe}
              error={errors.role}
            />
          </Field>
          {editing && (
            <Choices
              name="status"
              label="Trạng thái"
              hint={isMe ? "Bạn không tự khoá mình được" : undefined}
              choices={STATUSES}
              selected={[user.lockedAt ? "locked" : "active"]}
              disabled={isMe}
              mark
              className="grid-cols-2"
              error={errors.locked}
            />
          )}
          {isMe ? (
            <div>
              <p className="font-semibold text-ink">Mật khẩu</p>
              <p>
                Mật khẩu của bạn thì đổi ở{" "}
                <Link
                  href="/ho-so/mat-khau"
                  className="font-semibold text-brand underline-offset-4 hover:underline"
                >
                  trang Hồ sơ
                </Link>
              </p>
            </div>
          ) : (
            <div>
              <TextField
                name="password"
                type="password"
                label={editing ? "Đặt lại mật khẩu" : "Mật khẩu"}
                icon={KeyRound}
                iconColor="bg-violet/10 text-violet"
                placeholder={
                  editing ? "Để trống nếu không đổi" : "Ít nhất 8 ký tự"
                }
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onGenerate={() => {
                  setPassword(randomPassword());
                  form.clearErrors("password");
                }}
                error={errors.password}
              />
              {password && <PasswordStrength password={password} />}
            </div>
          )}
        </div>
        <div className={DIALOG_FOOTER}>
          <p role="alert" className="mr-auto text-danger empty:hidden">
            {form.message}
          </p>
          {editing && changes > 0 && !form.message && (
            <p className="mr-auto flex items-center gap-2 font-medium text-ink">
              <span className="size-2 rounded-full bg-accent" />
              {changes} thay đổi chưa lưu
            </p>
          )}
          <button type="button" onClick={onClose} className="btn-outline">
            Hủy
          </button>
          <button
            type="submit"
            disabled={form.pending}
            className="btn-primary gap-1.5"
          >
            {!editing && <Plus size={18} aria-hidden />}
            {form.pending
              ? "Đang lưu…"
              : editing
                ? "Lưu thay đổi"
                : "Thêm người dùng"}
          </button>
        </div>
      </form>
    </UserDialog>
  );
}
