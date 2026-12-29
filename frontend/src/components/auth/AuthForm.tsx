"use client";

import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { pathFor } from "@/lib/after-login";
import { ApiError, apiPost } from "@/lib/api";
import type { User } from "@/lib/session";
import { TextField } from "@/components/form/TextField";

/** Form dùng chung cho đăng nhập và đăng ký, chỉ khác ô "Tên của bạn" và API được gọi */
export function AuthForm({
  mode,
  next,
}: {
  mode: "login" | "register";
  next: string;
}) {
  const isRegister = mode === "register";
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // không để trình duyệt tự tải lại trang
    const form = event.currentTarget;
    setPending(true);
    setError(null);
    try {
      // Luật kiểm tra từng ô nằm ở backend, ở đây chỉ hiện lỗi backend trả về
      const { user } = await apiPost<{ user: User }>(
        `auth/${mode}`,
        Object.fromEntries(new FormData(form)),
      );
      router.replace(pathFor(user.role, next));
      router.refresh(); // để thanh menu lấy lại tên người vừa đăng nhập
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError);
      setPending(false);
      const firstWrong = Object.keys(apiError.errors ?? {})[0];
      if (firstWrong)
        form.querySelector<HTMLInputElement>(`[name="${firstWrong}"]`)?.focus();
    }
  }

  const errors = error?.errors ?? {};
  // method="post": lỡ bấm trước khi JavaScript tải xong thì mật khẩu cũng không hiện lên thanh địa chỉ
  return (
    <form onSubmit={submit} method="post" noValidate className="space-y-5">
      {isRegister && (
        <TextField
          name="name"
          label="Tên của bạn"
          placeholder="Nguyễn Văn A"
          autoComplete="name"
          error={errors.name}
        />
      )}
      <TextField
        name="email"
        type="email"
        label="Email"
        placeholder="ban@email.com"
        autoComplete="email"
        error={errors.email}
      />
      <TextField
        name="password"
        type="password"
        label="Mật khẩu"
        placeholder={isRegister ? "Ít nhất 8 ký tự" : "Nhập mật khẩu"}
        autoComplete={isRegister ? "new-password" : "current-password"}
        error={errors.password}
      />
      <div role="alert">
        {error && Object.keys(errors).length === 0 && (
          <p className="rounded-lg bg-danger/10 px-3 py-2 text-danger">
            {error.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="btn-accent w-full rounded-2xl py-4 text-[1.05rem]"
      >
        {pending ? "Đang xử lý…" : isRegister ? "Đăng ký" : "Đăng nhập"}
      </button>
    </form>
  );
}
