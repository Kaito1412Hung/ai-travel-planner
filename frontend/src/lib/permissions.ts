import { plain } from "./plain";

export interface Permission {
  /** Mã quyền, đặt lúc thêm rồi không đổi được */
  code: string;
  name: string;
  /** Quyền này cho làm gì */
  note: string;
  /** Tên nhóm, để xếp các quyền trong hộp vai trò cho dễ tìm */
  group: string;
  /** Gắn với chức năng có sẵn của web nên không xoá được */
  builtin: boolean;
}

/** Nhóm của những quyền không chọn nhóm nào */
export const OTHER_GROUP = "Quyền khác";

/** Gom các quyền theo nhóm, giữ nguyên thứ tự, "Quyền khác" luôn nằm cuối */
export function groupPermissions(permissions: Permission[]) {
  const groups = new Map<string, Permission[]>();
  for (const permission of permissions) {
    const items = groups.get(permission.group);
    if (items) items.push(permission);
    else groups.set(permission.group, [permission]);
  }
  return [...groups]
    .map(([group, items]) => ({ group, items }))
    .sort(
      (a, b) =>
        Number(a.group === OTHER_GROUP) - Number(b.group === OTHER_GROUP),
    );
}

/** Đoán nhóm theo tên quyền: "Xuất danh sách địa điểm" → "Địa điểm". Khớp nhiều nhóm thì lấy tên dài nhất */
export function guessGroup(name: string, groups: string[]) {
  const text = ` ${plain(name).replace(/\s+/g, " ")} `;
  return groups
    .filter((group) => text.includes(` ${plain(group)} `))
    .sort((a, b) => b.length - a.length)[0];
}

/** Từ đang tìm có trong tên, mã hoặc tên nhóm không. Gõ không dấu cũng được, nhiều từ thì phải có đủ */
export function matchesPermission(
  { name, code, group }: Permission,
  q: string,
) {
  const text = plain(`${name} ${code} ${group}`);
  return plain(q)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

/** Đặt mã giúp theo tên: "Quản lý bài viết" → "QUAN_LY_BAI_VIET" */
export const suggestCode = (name: string) =>
  plain(name)
    .replace(/[^a-z0-9]+/g, "_")
    .slice(0, 30)
    .replace(/^[_0-9]+|_+$/g, "")
    .toUpperCase();
