"use client";

import { TextField } from "@/components/form/TextField";
import { apiPost } from "@/lib/api";
import { useApiForm } from "@/lib/use-api-form";
import { Panel } from "./Panel";

/** Mục Đổi mật khẩu */
export function PasswordForm({ email }: { email: string }) {
  const form = useApiForm(async (values, element) => {
    await apiPost("profile/password", values);
    element.reset();
    return "Đã đổi mật khẩu";
  });

  return (
    <Panel
      title="Đổi mật khẩu"
      note="Đổi xong, các máy khác đang đăng nhập sẽ bị đăng xuất."
      button="Đổi mật khẩu"
      form={form}
    >
      {/* Ô ẩn: để trình duyệt biết lưu mật khẩu mới cho email nào */}
      <input
        type="email"
        autoComplete="username"
        value={email}
        readOnly
        hidden
      />
      <div className="max-w-md space-y-6">
        <TextField
          name="currentPassword"
          type="password"
          label="Mật khẩu hiện tại"
          autoComplete="current-password"
          error={form.errors.currentPassword}
        />
        <TextField
          name="newPassword"
          type="password"
          label="Mật khẩu mới"
          hint="Ít nhất 8 ký tự"
          autoComplete="new-password"
          error={form.errors.newPassword}
        />
      </div>
    </Panel>
  );
}
