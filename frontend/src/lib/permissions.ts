import { plain } from "./plain";

export interface Permission {
  /** Mã quyền, đặt lúc thêm rồi không đổi được */
  code: string;
  name: string;
  /** Quyền này cho làm gì */
  note: string;
  /** Tên nhóm, để chia hộp Gán quyền cho dễ tìm */
  group: string;
  /** Gắn với chức năng có sẵn của web nên không xoá được */
  builtin: boolean;
}

/** Gom các quyền theo nhóm, giữ nguyên thứ tự */
export function groupPermissions(permissions: Permission[]) {
  const groups = new Map<string, Permission[]>();
  for (const permission of permissions) {
    const items = groups.get(permission.group);
    if (items) items.push(permission);
    else groups.set(permission.group, [permission]);
  }
  return [...groups].map(([group, items]) => ({ group, items }));
}

/** Đặt mã giúp theo tên: "Quản lý bài viết" → "QUAN_LY_BAI_VIET" */
export const suggestCode = (name: string) =>
  plain(name)
    .replace(/[^a-z0-9]+/g, "_")
    .slice(0, 30)
    .replace(/^[_0-9]+|_+$/g, "")
    .toUpperCase();
