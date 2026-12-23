"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiPost } from "@/lib/api";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function logout() {
    setPending(true);
    try {
      await apiPost("auth/logout");
      router.refresh(); // server vẽ lại thanh menu theo trạng thái chưa đăng nhập
    } catch (err) {
      alert((err as Error).message);
    }
    setPending(false);
  }

  return (
    <button
      type="button"
      onClick={logout}
      disabled={pending}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2.5 font-medium whitespace-nowrap hover:bg-brand-soft group-data-clear/header:hover:bg-white/15 disabled:cursor-wait disabled:opacity-70"
    >
      <LogOut size={18} aria-hidden />
      Đăng xuất
    </button>
  );
}
