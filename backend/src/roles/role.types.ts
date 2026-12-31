export interface Role {
  /** Mã vai trò, trùng với users.role: admin, staff, user */
  code: string;
  name: string;
  note: string;
  /** Mã các quyền được gán */
  permissions: string[];
}

export interface Permission {
  code: string;
  name: string;
  /** Quyền này cho làm gì */
  note: string;
  /** Tên nhóm, để chia hộp Gán quyền cho dễ tìm */
  group: string;
  /** Gắn với chức năng có sẵn của web nên không xoá được */
  builtin: boolean;
}

/** Thứ tự quyền ở mọi nơi: quyền có sẵn đi theo nhóm, quyền thêm sau nằm cuối */
export const PERMISSION_ORDER = 'builtin DESC, position';
