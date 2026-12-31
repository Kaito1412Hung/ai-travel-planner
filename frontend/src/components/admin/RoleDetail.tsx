import { Check, KeyRound, X } from "lucide-react";
import { PERMISSIONS, type Role } from "@/lib/roles";
import { DIALOG_BODY, DIALOG_FOOTER } from "./DialogFrame";
import { RoleDialog } from "./RoleParts";

/** Hộp Xem chi tiết vai trò: mô tả, quyền nào có, quyền nào không */
export function RoleDetail({
  role,
  onClose,
  onAssign,
}: {
  role: Role;
  onClose: () => void;
  onAssign: () => void;
}) {
  return (
    <RoleDialog title="Chi tiết vai trò" role={role} onClose={onClose}>
      <div className={DIALOG_BODY}>
        <h3 className="text-lg">Mô tả</h3>
        <p className="mt-1.5 wrap-anywhere">{role.note || "Chưa có mô tả"}</p>
        <h3 className="mt-6 text-lg">
          Quyền được gán ({role.permissions.length}/{PERMISSIONS.length})
        </h3>
        <ul className="mt-3 grid grid-cols-2 gap-2.5">
          {PERMISSIONS.map(({ value, label, icon: Icon }) => {
            const given = role.permissions.includes(value);
            const Mark = given ? Check : X;
            return (
              <li
                key={value}
                className={`flex items-center gap-3 rounded-xl border border-line p-2.5 pr-4 font-medium ${given ? "text-ink" : "text-body/70"}`}
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-lg ${given ? "bg-brand text-white" : "bg-field"}`}
                >
                  <Icon size={18} aria-hidden />
                </span>
                {label}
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
