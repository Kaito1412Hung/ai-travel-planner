"use client";

import { CircleCheck, Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { apiDelete } from "@/lib/api";
import type { Permission } from "@/lib/permissions";
import type { Role } from "@/lib/roles";
import { AdminHeading } from "./AdminHeading";
import { ConfirmDialog } from "./ConfirmDialog";
import { RoleForm } from "./RoleForm";
import { CodeTag, PermissionCount } from "./RoleParts";
import { RowMenu } from "./RowMenu";
import { RowName } from "./RowName";

/** Trang Vai trò: nút Thêm vai trò, bảng (bấm tên là Xem chi tiết), nút ba chấm. Vai trò có sẵn của web thì không có Xoá */
export function RoleTable({
  roles,
  permissions,
}: {
  roles: Role[];
  permissions: Permission[];
}) {
  const router = useRouter();
  const [form, setForm] = useState<{ role?: Role; viewing?: boolean } | null>(
    null,
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<Role | null>(null); // vai trò sắp bị xoá
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const held = target?.userCount ?? 0; // còn người giữ thì không xoá được

  /** Không có role là thêm mới, viewing là chỉ xem */
  function open(role?: Role, viewing = false) {
    setDone("");
    setForm({ role, viewing });
  }

  function finish(message: string) {
    setForm(null);
    setDone(message);
    router.refresh(); // server lấy lại danh sách mới
  }

  function ask(role: Role) {
    setTarget(role);
    setError("");
    setDone("");
    dialog.current?.showModal();
  }

  async function remove() {
    if (!target) return;
    setPending(true);
    setError("");
    try {
      await apiDelete(`admin/roles/${target.code}`);
      dialog.current?.close();
      finish(`Đã xoá ${target.name}`);
    } catch (err) {
      setError((err as Error).message);
    }
    setPending(false);
  }

  return (
    <>
      <AdminHeading title="Vai trò" count={roles.length}>
        <button
          type="button"
          onClick={() => open()}
          className="btn-accent gap-2"
        >
          <Plus size={20} aria-hidden />
          Thêm vai trò
        </button>
      </AdminHeading>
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
                <td className="px-5 py-3 whitespace-nowrap">
                  <RowName onClick={() => open(role, true)}>
                    {role.name}
                  </RowName>
                </td>
                <td className="px-5 py-3">
                  <CodeTag code={role.code} />
                </td>
                <td className="px-5 py-3">
                  <PermissionCount role={role} />
                </td>
                <td className="px-5 py-3">
                  <RowMenu
                    id={`viec-${role.code}`}
                    label={`Các việc với ${role.name}`}
                  >
                    <button type="button" onClick={() => open(role, true)}>
                      <Eye size={19} aria-hidden />
                      Xem chi tiết
                    </button>
                    <button type="button" onClick={() => open(role)}>
                      <Pencil size={19} aria-hidden />
                      Sửa
                    </button>
                    {!role.builtin && (
                      <button
                        type="button"
                        onClick={() => ask(role)}
                        className="text-danger"
                      >
                        <Trash2 size={19} aria-hidden />
                        Xoá
                      </button>
                    )}
                  </RowMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {form && (
        <RoleForm
          role={form.role}
          viewing={form.viewing}
          permissions={permissions}
          onClose={() => setForm(null)}
          onSaved={finish}
        />
      )}
      <ConfirmDialog
        ref={dialog}
        title={
          held
            ? `Chưa xoá được ${target?.name}`
            : `Xoá vai trò ${target?.name}?`
        }
        note={
          held
            ? `Đang có ${held} người giữ vai trò này. Đổi họ sang vai trò khác ở trang Người dùng rồi mới xoá được.`
            : "Chưa có ai giữ vai trò này. Xoá rồi thì không lấy lại được."
        }
        button="Xoá"
        danger
        pending={pending}
        error={error}
        onConfirm={held ? undefined : remove}
      />
    </>
  );
}
