import {
  ClipboardCheck,
  LayoutDashboard,
  LayoutList,
  type LucideIcon,
  Luggage,
  MapPinned,
  UsersRound,
} from "lucide-react";

export interface Role {
  /** Mã vai trò: admin, staff, user. Không đổi được */
  code: string;
  name: string;
  note: string;
  permissions: string[];
}

/** Các quyền gán được, value trùng với PERMISSIONS ở backend/src/roles/role.types.ts */
export const PERMISSIONS: {
  value: string;
  label: string;
  icon: LucideIcon;
}[] = [
  { value: "dashboard", label: "Xem tổng quan", icon: LayoutDashboard },
  { value: "places", label: "Quản lý địa điểm", icon: MapPinned },
  { value: "approvals", label: "Phê duyệt", icon: ClipboardCheck },
  { value: "categories", label: "Quản lý danh mục", icon: LayoutList },
  { value: "users", label: "Quản lý người dùng", icon: UsersRound },
  { value: "trips", label: "Lên lịch trình", icon: Luggage },
];

/** Vai trò cao nhất, luôn đủ quyền */
export const isAdminRole = ({ code }: Pick<Role, "code">) => code === "admin";
