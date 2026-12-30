import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getCurrentUser } from "@/lib/session";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopBar } from "./AdminTopBar";
import { NoPermission } from "./NoPermission";

/**
 * Khung chung của các trang quản trị: thanh bên trái, thanh ngang phía trên, nội dung ở giữa.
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
    <div className="compact min-h-svh bg-field lg:grid lg:grid-cols-[14.5rem_minmax(0,1fr)]">
      <AdminSidebar />
      <div className="min-w-0">
        <AdminTopBar user={me} />
        <main className="mx-auto w-full max-w-[100rem] px-6 pb-14 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
