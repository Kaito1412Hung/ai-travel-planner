import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";
import { pathAfterLogin } from "@/lib/after-login";

export const metadata: Metadata = { title: "Đăng ký" };

export default async function RegisterPage({
  searchParams,
}: PageProps<"/dang-ky">) {
  const { tiep } = await searchParams;
  return <AuthPage mode="register" next={pathAfterLogin(tiep)} />;
}
