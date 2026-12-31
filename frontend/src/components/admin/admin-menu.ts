import {
  ClipboardCheck,
  KeyRound,
  LayoutDashboard,
  LayoutList,
  type LucideIcon,
  MapPinPlus,
  MapPinned,
  ShieldCheck,
  UserRoundCog,
  UsersRound,
} from "lucide-react";
import type { IconColor } from "./icon-colors";

export type AdminLink = { href: string; label: string; icon: LucideIcon };

const HOME = "/quan-ly";

/** Các trang đứng riêng, luôn nằm trên cùng thanh bên */
export const LINKS: AdminLink[] = [
  { href: HOME, label: "Tổng quan", icon: LayoutDashboard },
  {
    href: "/quan-ly/phe-duyet",
    label: "Phê duyệt",
    icon: ClipboardCheck,
  },
];

/** Các nhóm, bấm tên nhóm để sổ ra */
export const GROUPS: { label: string; pages: AdminLink[] }[] = [
  {
    label: "Địa điểm",
    pages: [
      { href: "/quan-ly/dia-diem", label: "Danh sách", icon: MapPinned },
      {
        href: "/quan-ly/them-dia-diem",
        label: "Thêm địa điểm",
        icon: MapPinPlus,
      },
    ],
  },
  {
    label: "Cài đặt",
    pages: [
      { href: "/quan-ly/danh-muc", label: "Danh mục", icon: LayoutList },
      { href: "/quan-ly/tai-khoan", label: "Người dùng", icon: UsersRound },
    ],
  },
];

/** Các ô bên trong trang Danh mục, xếp theo nhóm */
export const CATEGORIES: {
  label: string;
  icon: LucideIcon;
  pages: (AdminLink & { color: IconColor })[];
}[] = [
  {
    label: "Quản trị hệ thống",
    icon: ShieldCheck,
    pages: [
      {
        href: "/quan-ly/danh-muc/vai-tro",
        label: "Vai trò",
        icon: UserRoundCog,
        color: "violet",
      },
      {
        href: "/quan-ly/danh-muc/quyen",
        label: "Quyền",
        icon: KeyRound,
        color: "accent",
      },
    ],
  },
];

/** Đang ở trang này hoặc trang con của nó, ví dụ sửa một địa điểm thì vẫn tính là Danh sách */
export const isAt = (path: string, href: string) =>
  path === href || (href !== HOME && path.startsWith(`${href}/`));
