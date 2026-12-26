"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";

/** Hiện khi trang bị lỗi lúc tải, thường là vì backend hoặc database đang tắt */
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="container-page flex min-h-svh flex-col">
      <div className="flex h-19 items-center">
        <Logo />
      </div>
      <div className="grid grow place-content-center justify-items-center pb-19 text-center">
        <h1 className="text-3xl">Chưa tải được trang này</h1>
        <p className="mt-2 mb-6 text-lg">
          Máy chủ đang bận hoặc mất kết nối. Bạn thử lại sau ít phút nhé.
        </p>
        <div className="flex items-center gap-6">
          <button type="button" onClick={retry} className="btn-primary">
            Thử lại
          </button>
          <Link
            href="/"
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            Về trang chủ
          </Link>
        </div>
      </div>
    </main>
  );
}
