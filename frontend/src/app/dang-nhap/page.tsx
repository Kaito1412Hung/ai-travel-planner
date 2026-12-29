import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";
import { pathAfterLogin } from "@/lib/after-login";

export const metadata: Metadata = { title: "Đăng nhập" };

export default async function LoginPage({
  searchParams,
}: PageProps<"/dang-nhap">) {
  const { tiep } = await searchParams;
  return <AuthPage mode="login" next={pathAfterLogin(tiep)} />;
}
