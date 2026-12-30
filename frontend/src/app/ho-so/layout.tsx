import { redirect } from "next/navigation";
import { AdminPage } from "@/components/admin/AdminPage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProfileSidebar } from "@/components/profile/ProfileSidebar";
import { getCurrentUser } from "@/lib/session";

/**
 * Khung chung của các mục trong Hồ sơ: cột trái giữ nguyên, bên phải đổi theo mục.
 * Admin thì vẫn ở trong khu quản trị.
 * Chưa đăng nhập → trang đăng nhập
 */
export default async function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const me = await getCurrentUser();
  if (!me) redirect("/dang-nhap");
  const content = (
    <div className="grid items-start gap-6 pt-10 lg:grid-cols-[19rem_1fr]">
      <ProfileSidebar user={me} />
      {children}
    </div>
  );
  if (me.role === "admin") return <AdminPage>{content}</AdminPage>;
  return (
    <>
      <Header />
      <main className="-mb-18 bg-field pb-20">
        <div className="container-page">{content}</div>
      </main>
      <Footer />
    </>
  );
}
