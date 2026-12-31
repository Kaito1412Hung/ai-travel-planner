import { Check, KeyRound, X } from "lucide-react";
import { groupPermissions, type Permission } from "@/lib/permissions";
import type { Role } from "@/lib/roles";
import { DIALOG_BODY, DIALOG_FOOTER } from "./DialogFrame";
import { RoleDialog } from "./RoleParts";

/** Hộp Xem chi tiết vai trò: mô tả, quyền nào có, quyền nào không, chia theo nhóm */
export function RoleDetail({
  role,
  permissions,
  onClose,
  onAssign,
}: {
  role: Role;
  permissions: Permission[];
  onClose: () => void;
  onAssign: () => void;
}) {
  return (
    <RoleDialog title="Chi tiết vai trò" wide role={role} onClose={onClose}>
      <div className={DIALOG_BODY}>
        <h3 className="text-lg">Mô tả</h3>
        <p className="mt-1.5 wrap-anywhere">{role.note || "Chưa có mô tả"}</p>
        <h3 className="mt-6 text-lg">
          Quyền được gán ({role.permissions.length}/{permissions.length})
        </h3>
        <div className="mt-3 space-y-5">
          {groupPermissions(permissions).map(({ group, items }) => (
            <div key={group}>
              <h4 className="font-semibold text-ink">{group}</h4>
              <ul className="mt-2 grid grid-cols-2 gap-2.5">
                {items.map(({ code, name }) => {
                  const given = role.permissions.includes(code);
                  const Mark = given ? Check : X;
                  return (
                    <li
                      key={code}
                      className={`flex items-center gap-3 rounded-xl border border-line px-4 py-3 font-medium ${given ? "text-ink" : "text-body/70"}`}
                    >
                      <span className="min-w-0 wrap-anywhere">{name}</span>
                      <Mark
                        size={18}
                        strokeWidth={2.5}
                        aria-label={given ? "Có" : "Không có"}
                        className={`ml-auto shrink-0 ${given ? "text-green" : ""}`}
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className={DIALOG_FOOTER}>
        <button type="button" onClick={onClose} className="btn-outline">
          Đóng
        </button>
        <button type="button" onClick={onAssign} className="btn-primary gap-2">
          <KeyRound size={17} aria-hidden />
          Gán quyền
        </button>
      </div>
    </RoleDialog>
  );
}
