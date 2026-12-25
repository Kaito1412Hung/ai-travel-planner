"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { apiPatch } from "@/lib/api";
import type { Account } from "@/lib/session";

const dateText = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

/** Bảng tài khoản, mỗi dòng có nút cho hoặc gỡ quyền admin. myId: dòng của chính mình thì không có nút */
export function UserTable({ users, myId }: { users: Account[]; myId: number }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<Account | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const removing = target?.role === "admin";

  function ask(user: Account) {
    setTarget(user);
    setError("");
    setDone("");
    dialog.current?.showModal();
  }

  async function changeRole() {
    if (!target) return;
    setPending(true);
    setError("");
    try {
      await apiPatch(`admin/users/${target.id}/role`, {
        role: removing ? "user" : "admin",
      });
      setDone(
        removing
          ? `Đã gỡ quyền admin của ${target.name}`
          : `${target.name} đã là admin`,
      );
      dialog.current?.close();
      router.refresh(); // server lấy lại danh sách mới
    } catch (err) {
      setError((err as Error).message);
    }
    setPending(false);
  }

  return (
    <>
      <p role="status" className="min-h-7 font-medium text-brand">
        {done}
      </p>
      <div className="mt-2 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left">
          <thead className="bg-field text-sm text-ink">
            <tr>
              {["Tài khoản", "Ngày đăng ký", "Vai trò"].map((title) => (
                <th key={title} className="px-5 py-3 font-semibold">
                  {title}
                </th>
              ))}
              <th className="px-5 py-3">
                <span className="sr-only">Đổi quyền</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-line">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar name={user.name} url={user.avatarUrl} />
                    <div className="min-w-0 wrap-anywhere">
                      <p className="font-medium text-ink">{user.name}</p>
                      <p className="text-sm">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">{dateText(user.createdAt)}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium whitespace-nowrap ${user.role === "admin" ? "bg-brand text-white" : "bg-brand-soft text-ink"}`}
                  >
                    {user.role === "admin" ? "Admin" : "Người dùng"}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap">
                  {user.id === myId ? (
                    <span className="text-sm">Bạn</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => ask(user)}
                      className={`cursor-pointer font-semibold underline-offset-4 hover:underline ${user.role === "admin" ? "text-danger" : "text-brand"}`}
                    >
                      {user.role === "admin"
                        ? "Gỡ quyền admin"
                        : "Cho làm admin"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="change-role-title"
        className="m-auto w-full max-w-md rounded-3xl p-7 text-body backdrop:bg-ink/60"
      >
        <h2 id="change-role-title" className="text-xl wrap-anywhere">
          {removing
            ? `Gỡ quyền admin của ${target.name}?`
            : `Cho ${target?.name} làm admin?`}
        </h2>
        <p className="mt-2">
          {removing
            ? "Người này sẽ không vào được trang quản lý nữa."
            : "Người này sẽ vào được trang quản lý và đổi quyền của người khác, kể cả của bạn."}
        </p>
        <p role="alert" className="mt-2 text-danger empty:hidden">
          {error}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="cursor-pointer rounded-xl px-4 py-2.5 font-semibold hover:bg-field"
          >
            Thôi
          </button>
          <button
            type="button"
            onClick={changeRole}
            disabled={pending}
            className="btn-primary"
          >
            {pending ? "Đang đổi…" : removing ? "Gỡ quyền" : "Cho làm admin"}
          </button>
        </div>
      </dialog>
    </>
  );
}
