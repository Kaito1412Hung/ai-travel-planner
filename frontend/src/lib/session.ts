import { cookies, headers } from "next/headers";
import { cache } from "react";
import { BACKEND_URL } from "./backend-url";
import type { City } from "./places";
import type { Permission } from "./permissions";
import type { Role } from "./roles";
import type { LatestTrip, Trip } from "./trips";

/** Thông tin cơ bản, admin thấy trong danh sách tài khoản */
export interface Account {
  id: number;
  name: string;
  email: string;
  avatarUrl: string;
  /** Mã vai trò, xem lib/roles.ts */
  role: string;
  roleName: string;
  createdAt: string;
  /** Bị khoá từ lúc nào, null là đang hoạt động */
  lockedAt: string | null;
}

/** Một dòng trong trang Người dùng của admin */
export interface AccountWithTrips extends Account {
  tripCount: number;
}

/** Tài khoản của chính mình, có thêm thông tin riêng tư */
export interface User extends Account {
  phone: string;
  /** Dạng 2004-05-20, chưa điền thì null */
  birthday: string | null;
  gender: string;
  city: string;
  bio: string;
  /** Sở thích du lịch, ví dụ ["bien", "am-thuc"] */
  interests: string[];
  pace: string;
  budget: string;
  diet: string;
}

const TOKEN_COOKIE = "travel_token";

/** Gọi backend từ server Next.js, kèm vé đăng nhập của người đang xem trang */
async function fetchAsUser(path: string) {
  const token = (await cookies()).get(TOKEN_COOKIE);
  return fetch(`${BACKEND_URL}/api/${path}`, {
    headers: token ? { Cookie: `${token.name}=${token.value}` } : {},
    cache: "no-store",
  });
}

/**
 * Người đang đăng nhập, hoặc null. Chỉ gọi trong Server Component.
 * Chạy trên server nên trang tải xong là có sẵn tên, không bị nháy từ "Đăng nhập" sang tên người dùng.
 * cache(): nhiều nơi trong cùng một trang gọi hàm này thì chỉ hỏi backend 1 lần.
 */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(TOKEN_COOKIE);
  if (!token) return null;
  try {
    const res = await fetchAsUser("auth/me");
    return res.ok ? (await res.json()).user : null;
  } catch {
    return null; // backend đang tắt: coi như chưa đăng nhập, trang vẫn xem được
  }
});

/**
 * Người xem tự mở trang (gõ địa chỉ, bấm dấu trang), không phải bấm link trong web.
 * Trình duyệt tự gửi Sec-Fetch-Site: "none" khi tự mở, "same-origin" khi bấm link trong web.
 * Tải lại trang (F5) có thêm Cache-Control nên không tính, để đang xem trang nào thì vẫn ở trang đó
 */
export async function openedDirectly() {
  const list = await headers();
  return list.get("sec-fetch-site") === "none" && !list.has("cache-control");
}

/** Số liệu trang Dashboard */
export interface DashboardData {
  totals: {
    places: number;
    cities: number;
    users: number;
    trips: number;
  };
  latestUsers: Account[];
  latestTrips: (LatestTrip & { userName: string })[];
}

/** Chỉ admin, backend tự kiểm tra lại quyền */
export async function getDashboard(): Promise<DashboardData> {
  const res = await fetchAsUser("admin/dashboard");
  if (!res.ok) throw new Error(`Không lấy được số liệu (${res.status})`);
  return res.json();
}

/** 50 tài khoản mới nhất. Backend tự kiểm tra lại quyền admin, không phải admin thì báo lỗi */
export async function getUsers(): Promise<AccountWithTrips[]> {
  const res = await fetchAsUser("admin/users");
  if (!res.ok) throw new Error(`Không lấy được danh sách (${res.status})`);
  return (await res.json()).users;
}

/** Các vai trò và quyền được gán. Chỉ admin */
export async function getRoles(): Promise<Role[]> {
  const res = await fetchAsUser("admin/roles");
  if (!res.ok) throw new Error(`Không lấy được vai trò (${res.status})`);
  return (await res.json()).roles;
}

/** Các quyền gán được cho vai trò. Chỉ admin */
export async function getPermissions(): Promise<Permission[]> {
  const res = await fetchAsUser("admin/permissions");
  if (!res.ok) throw new Error(`Không lấy được quyền (${res.status})`);
  return (await res.json()).permissions;
}

/** Mọi điểm đến cho form địa điểm, kể cả nơi chưa có địa điểm nào. Chỉ admin */
export async function getAllCities(): Promise<Pick<City, "slug" | "name">[]> {
  const res = await fetchAsUser("admin/cities");
  if (!res.ok) throw new Error(`Không lấy được điểm đến (${res.status})`);
  return (await res.json()).cities;
}

/** Các chuyến đi của người đang đăng nhập, đi trước đứng trước */
export async function getMyTrips(): Promise<Trip[]> {
  const res = await fetchAsUser("trips");
  if (!res.ok) throw new Error(`Không lấy được chuyến đi (${res.status})`);
  return (await res.json()).trips;
}
