import { KeyRound, Pencil } from "lucide-react";
import type { Permission } from "@/lib/permissions";
import type { Role } from "@/lib/roles";
import { DIALOG_BODY, DIALOG_FOOTER, DialogShell } from "./DialogFrame";
import { GivenItem } from "./RoleParts";
import { TicketHead } from "./TicketHead";

/** Hộp Xem chi tiết quyền: tấm vé ghi tên, mã, mô tả, bên dưới là nhóm và vai trò nào đang có quyền này */
export function PermissionDetail({
  permission,
  roles,
  onClose,
  onEdit,
}: {
  permission: Permission;
  roles: Role[];
  onClose: () => void;
  onEdit: () => void;
}) {
  const { code, name, note, group, builtin } = permission;
  const has = (role: Role) => role.permissions.includes(code);
  const title = "Chi tiết quyền";
  return (
    <DialogShell title={title} width="max-w-2xl" onClose={onClose}>
      <TicketHead
        title={title}
        icon={KeyRound}
        tone="accent"
        codeLabel="Mã quyền"
        name={name}
        code={code}
        note={note || "Chưa có mô tả"}
        facts={[
          { label: "Nhóm", value: group },
          {
            label: "Loại quyền",
            value: builtin ? "Có sẵn của web" : "Tự thêm",
          },
        ]}
        full
      />
      <div className={DIALOG_BODY}>
        <h3 className="text-lg">
          Vai trò có quyền này ({roles.filter(has).length}/{roles.length})
        </h3>
        <ul className="mt-3 grid grid-cols-3 gap-2.5">
          {roles.map((role) => (
            <GivenItem key={role.code} name={role.name} given={has(role)} />
          ))}
        </ul>
      </div>
      <div className={DIALOG_FOOTER}>
        <button type="button" onClick={onClose} className="btn-outline">
          Đóng
        </button>
        <button type="button" onClick={onEdit} className="btn-primary gap-2">
          <Pencil size={17} aria-hidden />
          Sửa
        </button>
      </div>
    </DialogShell>
  );
}
