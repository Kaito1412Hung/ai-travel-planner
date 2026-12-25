import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { NoPermission } from "@/components/admin/NoPermission";
import { UserTable } from "@/components/admin/UserTable";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getCurrentUser, getUsers } from "@/lib/session";

export const metadata: Metadata = { title: "Quản lý tài khoản" };

/** Chưa đăng nhập → trang đăng nhập. Không phải admin → báo không có quyền */
export default async function UsersPage() {
  const me = await getCurrentUser();
  if (!me) redirect("/dang-nhap");
  return (
    <>
      <Header />
      <main className="container-page">
        {me.role === "admin" ? (
          <>
            <h1 className="pt-10 text-3xl">Quản lý tài khoản</h1>
            <UserTable users={await getUsers()} myId={me.id} />
          </>
        ) : (
          <NoPermission />
        )}
      </main>
      <Footer />
    </>
  );
}
