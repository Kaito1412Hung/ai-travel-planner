import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getCurrentUser } from "@/lib/session";
import { NoPermission } from "./NoPermission";

/** Khung chung của các trang quản lý. Chưa đăng nhập → trang đăng nhập. Không phải admin → báo không có quyền */
export async function AdminPage({ children }: { children: React.ReactNode }) {
  const me = await getCurrentUser();
  if (!me) redirect("/dang-nhap");
  return (
    <>
      <Header />
      <main className="container-page">
        {me.role === "admin" ? children : <NoPermission />}
      </main>
      <Footer />
    </>
  );
}
