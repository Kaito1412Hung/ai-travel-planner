import type { Metadata } from "next";
import { AdminHeading } from "@/components/admin/AdminHeading";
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
      <AdminHeading
        title="Quản lý tài khoản"
        note="Xem ai mới đăng ký, cho hoặc gỡ quyền admin"
      />
      <UserTable users={users} myId={me?.id ?? 0} />
    </>
  );
}
