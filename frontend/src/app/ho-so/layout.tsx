import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProfileSidebar } from "@/components/profile/ProfileSidebar";
import { getCurrentUser } from "@/lib/session";

/** Khung chung của các mục trong Hồ sơ: cột trái giữ nguyên, bên phải đổi theo mục. Chưa đăng nhập → trang đăng nhập */
export default async function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const me = await getCurrentUser();
  if (!me) redirect("/dang-nhap");
  return (
    <>
      <Header />
      <main className="-mb-18 bg-field pt-10 pb-20">
        <div className="container-page grid items-start gap-6 lg:grid-cols-[19rem_1fr]">
          <ProfileSidebar user={me} />
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
