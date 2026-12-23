import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import thuyenCa from "@/images/thuyen-ca.jpg";
import { getCurrentUser } from "@/lib/session";
import { AuthForm } from "./AuthForm";

const TEXT = {
  login: {
    title: "Đăng nhập",
    question: "Chưa có tài khoản?",
    other: { href: "/dang-ky", label: "Đăng ký" },
  },
  register: {
    title: "Tạo tài khoản",
    question: "Đã có tài khoản?",
    other: { href: "/dang-nhap", label: "Đăng nhập" },
  },
} as const;

/** Trang đăng nhập / đăng ký: một bên là ảnh, một bên là form. Điện thoại thì ảnh nằm trên */
export async function AuthPage({ mode }: { mode: "login" | "register" }) {
  if (await getCurrentUser()) redirect("/"); // đăng nhập rồi thì không cần vào đây nữa
  const text = TEXT[mode];
  return (
    <main className="grid min-h-svh grid-rows-[13rem_1fr] gap-4 p-4 md:grid-cols-[1.1fr_1fr] md:grid-rows-1">
      <div className="relative overflow-hidden rounded-3xl">
        <Image
          src={thuyenCa}
          alt="Thuyền cá neo trên biển Vũng Tàu"
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 768px) 80vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex justify-center px-2.5 py-7 md:items-center md:px-10">
        <div className="w-full max-w-sm">
          <Logo />
          <h1 className="mt-9 text-4xl">{text.title}</h1>
          <p className="mt-2 mb-6">
            {text.question}{" "}
            <Link
              href={text.other.href}
              className="font-semibold text-brand underline-offset-4 hover:underline"
            >
              {text.other.label}
            </Link>
          </p>
          <AuthForm mode={mode} />
        </div>
      </div>
    </main>
  );
}
