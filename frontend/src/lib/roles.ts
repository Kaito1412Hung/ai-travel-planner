export interface Role {
  /** Mã vai trò: admin, staff, user, hoặc vai trò tự thêm. Không đổi được */
  code: string;
  name: string;
  note: string;
  /** Mã các quyền được gán, xem lib/permissions.ts */
  permissions: string[];
  /** Mấy người đang giữ vai trò này */
  userCount: number;
  /** Có sẵn của web nên không xoá được */
  builtin: boolean;
}

/** Vai trò cao nhất, luôn đủ quyền */
export const isAdminRole = ({ code }: Pick<Role, "code">) => code === "admin";
