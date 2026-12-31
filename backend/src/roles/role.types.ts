/** Các quyền gán được cho vai trò. Tên tiếng Việt nằm ở frontend/src/lib/roles.ts */
export const PERMISSIONS = ['dashboard', 'places', 'approvals', 'categories', 'users', 'trips'] as const;
export type Permission = (typeof PERMISSIONS)[number];

export interface Role {
  /** Mã vai trò, trùng với users.role: admin, staff, user */
  code: string;
  name: string;
  note: string;
  permissions: Permission[];
}
