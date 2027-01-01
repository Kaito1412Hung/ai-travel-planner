"use client";

import { CircleCheck, Eye, Lock, LockOpen, Pencil, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { apiPatch } from "@/lib/api";
import { dateText } from "@/lib/date-text";
import type { Role } from "@/lib/roles";
import type { AccountWithTrips } from "@/lib/session";
import { AdminHeading } from "./AdminHeading";
import { ConfirmDialog } from "./ConfirmDialog";
import { RowMenu } from "./RowMenu";
import { RowName } from "./RowName";
import { RoleBadge, StatusBadge } from "./UserBadges";
import { UserDetail } from "./UserDetail";
import { UserForm } from "./UserForm";

/** Trang Người dùng: nút Thêm người dùng, bảng, bấm tên là Xem chi tiết, nút ba chấm có Xem chi tiết, Sửa, Khoá. myId: chính mình thì không có Khoá */
export function UserTable({
  users,
  roles,
  myId,
}: {
  users: AccountWithTrips[];
  /** Danh mục Vai trò, để chọn trong hộp Thêm và Sửa */
  roles: Role[];
  myId: number;
}) {
  const router = useRouter();
  const lockDialog = useRef<HTMLDialogElement>(null);
  const [viewed, setViewed] = useState<AccountWithTrips | null>(null);
  const [form, setForm] = useState<{ user?: AccountWithTrips } | null>(null);
  const [target, setTarget] = useState<AccountWithTrips | null>(null); // người sắp bị khoá hoặc mở khoá
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const unlocking = Boolean(target?.lockedAt);

  function view(user: AccountWithTrips) {
    setDone("");
    setViewed(user);
  }

  /** Không có user là thêm mới */
  function openForm(user?: AccountWithTrips) {
    setDone("");
    setForm({ user });
  }

  function finish(message: string) {
    setDone(message);
    router.refresh(); // server lấy lại danh sách mới
  }

  function askLock(user: AccountWithTrips) {
    setTarget(user);
    setError("");
    setDone("");
    lockDialog.current?.showModal();
  }

  async function changeLock() {
    if (!target) return;
    setPending(true);
    setError("");
    try {
      await apiPatch(`admin/users/${target.id}`, { locked: !unlocking });
      lockDialog.current?.close();
      finish(`Đã ${unlocking ? "mở khoá" : "khoá"} ${target.name}`);
    } catch (err) {
      setError((err as Error).message);
    }
    setPending(false);
  }

  return (
    <>
      <AdminHeading title="Quản lý người dùng">
        <button
          type="button"
          onClick={() => openForm()}
          className="btn-accent gap-2"
        >
          <Plus size={19} aria-hidden />
          Thêm người dùng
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
              {["Người dùng", "Vai trò", "Trạng thái", "Ngày tạo"].map(
                (title) => (
                  <th key={title} className="px-5 py-3.5 font-semibold">
                    {title}
                  </th>
                ),
              )}
              <th className="px-5 py-3.5 text-right font-semibold">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t border-line transition-colors hover:bg-field/60"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar name={user.name} url={user.avatarUrl} />
                    <div className="min-w-0 wrap-anywhere">
                      <p className="text-lg font-medium text-ink">
                        <RowName onClick={() => view(user)}>
                          {user.name}
                        </RowName>
                        {user.id === myId && " (bạn)"}
                      </p>
                      <p className="text-base">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <RoleBadge role={user.role} name={user.roleName} />
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge lockedAt={user.lockedAt} />
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap">
                  {dateText(user.createdAt)}
                </td>
                <td className="px-5 py-3.5">
                  <RowMenu
                    id={`viec-${user.id}`}
                    label={`Các việc với ${user.name}`}
                  >
                    <button type="button" onClick={() => view(user)}>
                      <Eye size={19} aria-hidden />
                      Xem chi tiết
                    </button>
                    <button type="button" onClick={() => openForm(user)}>
                      <Pencil size={19} aria-hidden />
                      Sửa
                    </button>
                    {user.id !== myId && (
                      <button
                        type="button"
                        onClick={() => askLock(user)}
                        className={user.lockedAt ? "" : "text-danger"}
                      >
                        {user.lockedAt ? (
                          <LockOpen size={19} aria-hidden />
                        ) : (
                          <Lock size={19} aria-hidden />
                        )}
                        {user.lockedAt ? "Mở khoá" : "Khoá tài khoản"}
                      </button>
                    )}
                  </RowMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewed && <UserDetail user={viewed} onClose={() => setViewed(null)} />}
      {form && (
        <UserForm
          user={form.user}
          roles={roles}
          isMe={form.user?.id === myId}
          onClose={() => setForm(null)}
          onSaved={(message) => {
            setForm(null);
            finish(message);
          }}
        />
      )}
      <ConfirmDialog
        ref={lockDialog}
        title={`${unlocking ? "Mở khoá" : "Khoá"} ${target?.name}?`}
        note={
          unlocking
            ? "Người này đăng nhập lại được như bình thường."
            : "Người này bị đăng xuất ngay và không đăng nhập được nữa. Dữ liệu vẫn còn, bạn mở khoá lại lúc nào cũng được."
        }
        button={unlocking ? "Mở khoá" : "Khoá tài khoản"}
        danger={!unlocking}
        pending={pending}
        error={error}
        onConfirm={changeLock}
      />
    </>
  );
}
