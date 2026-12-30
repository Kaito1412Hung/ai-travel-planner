"use client";

import { CircleCheck, Eye, Lock, LockOpen, Pencil } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { apiPatch } from "@/lib/api";
import { dateText } from "@/lib/date-text";
import type { AccountWithTrips } from "@/lib/session";
import { ConfirmDialog } from "./ConfirmDialog";
import { RowMenu } from "./RowMenu";
import { RoleBadge, StatusBadge } from "./UserBadges";
import { UserDetail } from "./UserDetail";
import { UserEdit } from "./UserEdit";

/** Bảng người dùng, nút ba chấm có Xem chi tiết, Sửa, Khoá. myId: chính mình thì không có Khoá */
export function UserTable({
  users,
  myId,
}: {
  users: AccountWithTrips[];
  myId: number;
}) {
  const router = useRouter();
  const lockDialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState<{
    kind: "view" | "edit";
    user: AccountWithTrips;
  } | null>(null);
  const [target, setTarget] = useState<AccountWithTrips | null>(null); // người sắp bị khoá hoặc mở khoá
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const unlocking = Boolean(target?.lockedAt);

  function open(kind: "view" | "edit", user: AccountWithTrips) {
    setDone("");
    setOpened({ kind, user });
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
                        {user.name}
                        {user.id === myId && " (bạn)"}
                      </p>
                      <p className="text-base">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <RoleBadge role={user.role} />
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
                    <button type="button" onClick={() => open("view", user)}>
                      <Eye size={19} aria-hidden />
                      Xem chi tiết
                    </button>
                    <button type="button" onClick={() => open("edit", user)}>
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

      {opened?.kind === "view" && (
        <UserDetail
          user={opened.user}
          isMe={opened.user.id === myId}
          onClose={() => setOpened(null)}
          onEdit={() => open("edit", opened.user)}
          onLock={() => {
            setOpened(null);
            askLock(opened.user);
          }}
        />
      )}
      {opened?.kind === "edit" && (
        <UserEdit
          user={opened.user}
          isMe={opened.user.id === myId}
          onClose={() => setOpened(null)}
          onSaved={(name) => {
            setOpened(null);
            finish(`Đã lưu ${name}`);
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
