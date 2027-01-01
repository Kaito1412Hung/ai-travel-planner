import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/AdminPage";
import { UserTable } from "@/components/admin/UserTable";
import { getCurrentUser, getRoles, getUsers } from "@/lib/session";

export const metadata: Metadata = { title: "Quản lý người dùng" };

export default function UsersPage() {
  return (
    <AdminPage>
      <Users />
    </AdminPage>
  );
}

/** Tách riêng để chỉ chạy khi AdminPage đã cho vào */
async function Users() {
  const [me, users, roles] = await Promise.all([
    getCurrentUser(),
    getUsers(),
    getRoles(),
  ]);
  return <UserTable users={users} roles={roles} myId={me?.id ?? 0} />;
}
