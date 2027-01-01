"use client";

import { CircleCheck, Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { apiDelete } from "@/lib/api";
import type { Permission } from "@/lib/permissions";
import { isAdminRole, type Role } from "@/lib/roles";
import { AdminHeading } from "./AdminHeading";
import { ConfirmDialog } from "./ConfirmDialog";
import { PermissionDetail } from "./PermissionDetail";
import { PermissionForm } from "./PermissionForm";
import { CodeTag } from "./RoleParts";
import { RowMenu } from "./RowMenu";
import { RowName } from "./RowName";

/** Trang Quyền: nút Thêm quyền, bảng (bấm tên là Xem chi tiết), nút ba chấm có Xem chi tiết, Sửa và Xoá. Quyền có sẵn của web thì không có Xoá */
export function PermissionTable({
  permissions,
  roles,
}: {
  permissions: Permission[];
  roles: Role[];
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState<{ permission?: Permission } | null>(null);
  const [viewed, setViewed] = useState<Permission | null>(null);
  const [target, setTarget] = useState<Permission | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  function open(permission?: Permission) {
    setDone("");
    setViewed(null);
    setForm({ permission });
  }

  function view(permission: Permission) {
    setDone("");
    setViewed(permission);
  }

  function ask(permission: Permission) {
    setTarget(permission);
    setError("");
    setDone("");
    dialog.current?.showModal();
  }

  function finish(message: string) {
    setForm(null);
    setDone(message);
    router.refresh(); // server lấy lại danh sách mới
  }

  async function remove() {
    if (!target) return;
    setPending(true);
    setError("");
    try {
      await apiDelete(`admin/permissions/${target.code}`);
      dialog.current?.close();
      finish(`Đã xoá ${target.name}`);
    } catch (err) {
      setError((err as Error).message);
    }
    setPending(false);
  }

  /** Vai trò sẽ mất quyền này. Không tính Quản trị viên vì vai trò đó luôn đủ quyền */
  const losers = roles
    .filter(
      (role) =>
        !isAdminRole(role) && target && role.permissions.includes(target.code),
    )
    .map(({ name }) => name)
    .join(", ");

  return (
    <>
      <AdminHeading title="Quyền" count={permissions.length}>
        <button
          type="button"
          onClick={() => open()}
          className="btn-accent gap-2"
        >
          <Plus size={20} aria-hidden />
          Thêm quyền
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
              {["Quyền", "Mã quyền", "Mô tả"].map((title) => (
                <th key={title} className="px-5 py-3.5 font-semibold">
                  {title}
                </th>
              ))}
              <th className="px-5 py-3.5 text-right font-semibold whitespace-nowrap">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr
                key={permission.code}
                className="border-t border-line transition-colors hover:bg-field/60"
              >
                <td className="px-5 py-3">
                  <div className="min-w-52 wrap-anywhere">
                    <RowName onClick={() => view(permission)}>
                      {permission.name}
                    </RowName>
                  </div>
                </td>
                <td className="px-5 py-3 whitespace-nowrap">
                  <CodeTag code={permission.code} />
                </td>
                <td className="px-5 py-3 wrap-anywhere">
                  {permission.note || "Chưa có mô tả"}
                </td>
                <td className="px-5 py-3">
                  <RowMenu
                    id={`viec-${permission.code}`}
                    label={`Các việc với ${permission.name}`}
                  >
                    <button type="button" onClick={() => view(permission)}>
                      <Eye size={19} aria-hidden />
                      Xem chi tiết
                    </button>
                    <button type="button" onClick={() => open(permission)}>
                      <Pencil size={19} aria-hidden />
                      Sửa
                    </button>
                    {!permission.builtin && (
                      <button
                        type="button"
                        onClick={() => ask(permission)}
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

      {viewed && (
        <PermissionDetail
          permission={viewed}
          roles={roles}
          onClose={() => setViewed(null)}
          onEdit={() => open(viewed)}
        />
      )}
      {form && (
        <PermissionForm
          permission={form.permission}
          permissions={permissions}
          onClose={() => setForm(null)}
          onSaved={finish}
        />
      )}
      <ConfirmDialog
        ref={dialog}
        title={`Xoá quyền ${target?.name}?`}
        note={
          losers
            ? `${losers} đang có quyền này, xoá rồi thì không còn nữa.`
            : "Chưa gán cho vai trò nào. Xoá rồi thì không lấy lại được."
        }
        button="Xoá"
        danger
        pending={pending}
        error={error}
        onConfirm={remove}
      />
    </>
  );
}
