import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/AdminPage";
import { UserTable } from "@/components/admin/UserTable";
import { getCurrentUser, getUsers } from "@/lib/session";

export const metadata: Metadata = { title: "Quản lý tài khoản" };

export default function UsersPage() {
  return (
    <AdminPage>
      <Users />
    </AdminPage>
  );
}

/** Tách riêng để chỉ chạy khi AdminPage đã cho vào */
async function Users() {
  const [me, users] = await Promise.all([getCurrentUser(), getUsers()]);
  return (
    <>
      <h1 className="pt-10 text-3xl">Quản lý tài khoản</h1>
      <UserTable users={users} myId={me?.id ?? 0} />
    </>
  );
}
