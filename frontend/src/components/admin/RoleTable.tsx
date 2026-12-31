"use client";

import { CircleCheck, Eye, KeyRound, Pencil } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Permission } from "@/lib/permissions";
import type { Role } from "@/lib/roles";
import { RoleDetail } from "./RoleDetail";
import { RoleEdit, RolePermissions } from "./RoleForms";
import { CodeTag, PermissionCount } from "./RoleParts";
import { RowMenu } from "./RowMenu";

type Kind = "view" | "edit" | "assign";

/** Bảng vai trò, nút ba chấm có Xem chi tiết, Sửa, Gán quyền */
export function RoleTable({
  roles,
  permissions,
}: {
  roles: Role[];
  permissions: Permission[];
}) {
  const router = useRouter();
  const [opened, setOpened] = useState<{ kind: Kind; role: Role } | null>(null);
  const [done, setDone] = useState("");

  function open(kind: Kind, role: Role) {
    setDone("");
    setOpened({ kind, role });
  }

  const close = () => setOpened(null);
  function finish(name: string) {
    close();
    setDone(`Đã lưu ${name}`);
    router.refresh(); // server lấy lại danh sách mới
  }

  return (
    <>
      <p
        role="status"
        className="mt-4 flex items-center gap-1.5 font-medium text-brand empty:hidden"
      >
        {done && (
          <>
            <CircleCheck size={18} aria-hidden />
            {done}
          </>
        )}
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="admin-table">
          <thead>
            <tr>
              {["Vai trò", "Mã vai trò", "Quyền được gán"].map((title) => (
                <th key={title} className="px-5 py-3.5 font-semibold">
                  {title}
                </th>
              ))}
              <th className="px-5 py-3.5 text-right font-semibold">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr
                key={role.code}
                className="border-t border-line transition-colors hover:bg-field/60"
              >
                <td className="px-5 py-3">
                  <span className="text-lg font-medium whitespace-nowrap text-ink">
                    {role.name}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <CodeTag code={role.code} />
                </td>
                <td className="px-5 py-3">
                  <PermissionCount
                    role={role}
                    onClick={() => open("view", role)}
                  />
                </td>
                <td className="px-5 py-3">
                  <RowMenu
                    id={`viec-${role.code}`}
                    label={`Các việc với ${role.name}`}
                  >
                    <button type="button" onClick={() => open("view", role)}>
                      <Eye size={19} aria-hidden />
                      Xem chi tiết
                    </button>
                    <button type="button" onClick={() => open("edit", role)}>
                      <Pencil size={19} aria-hidden />
                      Sửa
                    </button>
                    <button type="button" onClick={() => open("assign", role)}>
                      <KeyRound size={19} aria-hidden />
                      Gán quyền
                    </button>
                  </RowMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {opened?.kind === "view" && (
        <RoleDetail
          role={opened.role}
          permissions={permissions}
          onClose={close}
          onAssign={() => open("assign", opened.role)}
        />
      )}
      {opened?.kind === "edit" && (
        <RoleEdit role={opened.role} onClose={close} onSaved={finish} />
      )}
      {opened?.kind === "assign" && (
        <RolePermissions
          role={opened.role}
          permissions={permissions}
          onClose={close}
          onSaved={finish}
        />
      )}
    </>
  );
}
