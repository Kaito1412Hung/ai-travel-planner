import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";

export const metadata: Metadata = { title: "Đăng ký" };

export default function RegisterPage() {
  return <AuthPage mode="register" />;
}
