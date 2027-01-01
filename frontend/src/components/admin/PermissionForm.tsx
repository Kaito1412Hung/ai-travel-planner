import { KeyRound } from "lucide-react";
import { groupPermissions, type Permission } from "@/lib/permissions";
import { CatalogForm } from "./CatalogForm";
import { GroupField, groupIn } from "./GroupField";

/** Hộp Thêm quyền, có permission thì là hộp Sửa */
export function PermissionForm({
  permission,
  permissions,
  onClose,
  onSaved,
}: {
  permission?: Permission;
  /** Mọi quyền đang có, để biết có những nhóm nào */
  permissions: Permission[];
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const groups = groupPermissions(permissions).map(({ group }) => group);
  return (
    <CatalogForm
      noun="quyền"
      icon={KeyRound}
      tone="accent"
      path="admin/permissions"
      example="Quản lý bài viết"
      notePlaceholder="Quyền này cho làm gì"
      item={permission}
      more={{
        afterCode: (name, errors) => (
          <GroupField
            name={name}
            groups={groups}
            current={permission?.group}
            error={errors.group}
          />
        ),
        read: (data) => ({ group: groupIn(data) }),
      }}
      onClose={onClose}
      onSaved={onSaved}
    />
  );
}
