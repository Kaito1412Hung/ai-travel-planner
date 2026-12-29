import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getCurrentUser } from "@/lib/session";
import { AdminSidebar } from "./AdminSidebar";
import { NoPermission } from "./NoPermission";

/**
 * Khung chung của các trang quản trị: thanh bên trái, nội dung bên phải.
 * Chưa đăng nhập → trang đăng nhập. Không phải admin → báo không có quyền, vẫn là trang của khách
 */
export async function AdminPage({ children }: { children: React.ReactNode }) {
  const me = await getCurrentUser();
  if (!me) redirect("/dang-nhap");
  if (me.role !== "admin")
    return (
      <>
        <Header />
        <main className="container-page">
          <NoPermission />
        </main>
        <Footer />
      </>
    );
  return (
    <div className="min-h-svh bg-field lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <AdminSidebar user={me} />
      <main className="mx-auto w-full max-w-300 px-6 pb-14 lg:px-10">
        {children}
      </main>
    </div>
  );
}
