export interface Role {
  /** Mã vai trò: admin, staff, user. Không đổi được */
  code: string;
  name: string;
  note: string;
  /** Mã các quyền được gán, xem lib/permissions.ts */
  permissions: string[];
}

/** Vai trò cao nhất, luôn đủ quyền */
export const isAdminRole = ({ code }: Pick<Role, "code">) => code === "admin";
