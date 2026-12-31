"use client";

import {
  CircleCheck,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { Choices } from "@/components/form/Choices";
import { TextField } from "@/components/form/TextField";
import { apiPatch } from "@/lib/api";
import { randomPassword } from "@/lib/password";
import type { Account } from "@/lib/session";
import { useApiForm } from "@/lib/use-api-form";
import { PasswordStrength } from "./PasswordStrength";
import { DIALOG_BODY, DIALOG_FOOTER } from "./DialogFrame";
import { UserDialog } from "./UserDialog";

const ROLES = [
  { value: "user", label: "Khách hàng", icon: UserRound },
  { value: "admin", label: "Quản trị viên", icon: ShieldCheck },
];
const STATUSES = [
  {
    value: "active",
    label: "Hoạt động",
    icon: CircleCheck,
    tone: "green" as const,
  },
  { value: "locked", label: "Khoá", icon: Lock, tone: "danger" as const },
];

/** Hộp Sửa người dùng. isMe: vai trò, trạng thái của chính mình chỉ để xem, mật khẩu thì đổi ở Hồ sơ */
export function UserEdit({
  user,
  isMe,
  onClose,
  onSaved,
}: {
  user: Account;
  isMe: boolean;
  onClose: () => void;
  onSaved: (name: string) => void;
}) {
  // Ô nào không có trong form (undefined) thì không gửi, backend giữ nguyên
  const form = useApiForm(async ({ name, email, role, status, password }) => {
    const saved = await apiPatch<{ user: Account }>(`admin/users/${user.id}`, {
      name,
      email,
      role,
      locked: status && status === "locked",
      password: password || undefined,
    });
    onSaved(saved.user.name);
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
      role: isMe ? user.role : (text("role") as Account["role"]),
      lockedAt:
        text("status") === "locked"
          ? (user.lockedAt ?? new Date().toISOString())
          : null,
    });
  }

  return (
    <UserDialog title="Sửa người dùng" user={preview} onClose={onClose}>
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
            maxLength={100}
            autoComplete="off"
            defaultValue={user.name}
            error={errors.name}
          />
          <TextField
            name="email"
            type="email"
            label="Email"
            icon={Mail}
            maxLength={255}
            autoComplete="off"
            defaultValue={user.email}
            error={errors.email}
          />
          <Choices
            name="role"
            label="Vai trò"
            hint={isMe ? "Bạn không tự đổi của mình được" : undefined}
            choices={ROLES}
            selected={[user.role]}
            disabled={isMe}
            mark
            className="grid-cols-2"
            error={errors.role}
          />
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
                label="Đặt lại mật khẩu"
                icon={KeyRound}
                placeholder="Để trống nếu không đổi"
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
          {changes > 0 && !form.message && (
            <p className="mr-auto flex items-center gap-2 font-medium text-ink">
              <span className="size-2 rounded-full bg-accent" />
              {changes} thay đổi chưa lưu
            </p>
          )}
          <button type="button" onClick={onClose} className="btn-outline">
            Hủy
          </button>
          <button type="submit" disabled={form.pending} className="btn-primary">
            {form.pending ? "Đang lưu…" : "Lưu thay đổi"}
          </button>
        </div>
      </form>
    </UserDialog>
  );
}
