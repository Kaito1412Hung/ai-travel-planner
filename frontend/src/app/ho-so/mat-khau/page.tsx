import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PasswordForm } from "@/components/profile/PasswordForm";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Đổi mật khẩu" };

export default async function PasswordPage() {
  const me = await getCurrentUser();
  if (!me) redirect("/dang-nhap");
  return <PasswordForm email={me.email} />;
}
