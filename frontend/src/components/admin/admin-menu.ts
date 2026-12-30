import {
  ClipboardCheck,
  LayoutDashboard,
  LayoutList,
  type LucideIcon,
  MapPinPlus,
  MapPinned,
  UsersRound,
} from "lucide-react";

export type AdminLink = { href: string; label: string; icon: LucideIcon };

const HOME = "/quan-ly";

/** Các trang đứng riêng, luôn nằm trên cùng thanh bên */
export const LINKS: AdminLink[] = [
  { href: HOME, label: "Tổng quan", icon: LayoutDashboard },
  {
    href: "/quan-ly/duyet-dat-cho",
    label: "Duyệt đặt chỗ",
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
      { href: "/quan-ly/tai-khoan", label: "Người dùng", icon: UsersRound },
      { href: "/quan-ly/danh-muc", label: "Danh mục", icon: LayoutList },
    ],
  },
];

/** Đang ở trang này hoặc trang con của nó, ví dụ sửa một địa điểm thì vẫn tính là Danh sách */
export const isAt = (path: string, href: string) =>
  path === href || (href !== HOME && path.startsWith(`${href}/`));
