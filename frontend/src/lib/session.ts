import { cookies } from "next/headers";
import { cache } from "react";
import { BACKEND_URL } from "./backend-url";

export interface User {
  id: number;
  name: string;
  email: string;
  avatarUrl: string;
  role: "user" | "admin";
  createdAt: string;
}

/**
 * Người đang đăng nhập, hoặc null. Chỉ gọi trong Server Component.
 * Chạy trên server nên trang tải xong là có sẵn tên, không bị nháy từ "Đăng nhập" sang tên người dùng.
 * cache(): nhiều nơi trong cùng một trang gọi hàm này thì chỉ hỏi backend 1 lần.
 */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get("travel_token");
  if (!token) return null;
  try {
    const res = await fetch(`${BACKEND_URL}/api/auth/me`, {
      headers: { Cookie: `${token.name}=${token.value}` },
      cache: "no-store",
    });
    return res.ok ? (await res.json()).user : null;
  } catch {
    return null; // backend đang tắt: coi như chưa đăng nhập, trang vẫn xem được
  }
});
