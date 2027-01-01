import { UserRoundCog } from "lucide-react";
import type { Permission } from "@/lib/permissions";
import { isAdminRole, type Role } from "@/lib/roles";
import { CatalogForm } from "./CatalogForm";
import { PermissionGroups } from "./PermissionGroups";

/**
 * Hộp Thêm vai trò, có role thì là hộp Sửa, thêm viewing là hộp Xem chi tiết: tên, mã, mô tả, quyền được gán lấy từ danh mục Quyền.
 * Quản trị viên luôn đủ quyền nên phần quyền chỉ để xem
 */
export function RoleForm({
  role,
  viewing,
  permissions,
  onClose,
  onSaved,
}: {
  role?: Role;
  viewing?: boolean;
  permissions: Permission[];
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const isAdmin = Boolean(role && isAdminRole(role));
  return (
    <CatalogForm
      noun="vai trò"
      icon={UserRoundCog}
      tone="brand"
      path="admin/roles"
      example="Cộng tác viên"
      notePlaceholder="Vai trò này làm những việc gì"
      width="max-w-[52rem]"
      item={role}
      viewing={viewing}
      more={{
        afterNote: (errors) => (
          <PermissionGroups
            permissions={permissions}
            selected={role?.permissions ?? []}
            locked={viewing || isAdmin}
            note={isAdmin ? "Quản trị viên luôn có đủ quyền" : undefined}
            error={errors.permissions}
          />
        ),
        read: (data) =>
          isAdmin
            ? {}
            : { permissions: data.getAll("permissions").map(String) },
      }}
      onClose={onClose}
      onSaved={onSaved}
    />
  );
}
