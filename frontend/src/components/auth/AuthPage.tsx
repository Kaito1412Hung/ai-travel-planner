import { House } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { pathFor } from "@/lib/after-login";
import { photoUrl } from "@/lib/places";
import { getCurrentUser } from "@/lib/session";
import { AuthForm } from "./AuthForm";

/** Hoàng hôn Bãi Sao, Phú Quốc */
const PHOTO = "1698809807960-758cf416e96e";

const TEXT = {
  login: {
    title: "Đăng nhập",
    note: "Mừng bạn quay lại! Chuyến tới mình đi đâu?",
    question: "Chưa có tài khoản?",
    other: { href: "/dang-ky", label: "Đăng ký ngay" },
  },
  register: {
    title: "Tạo tài khoản",
    note: "Chỉ mất một phút, rồi rủ cả nhóm cùng lên lịch.",
    question: "Đã có tài khoản?",
    other: { href: "/dang-nhap", label: "Đăng nhập" },
  },
} as const;

/** Trang đăng nhập / đăng ký: ảnh phủ cả màn hình, khung trắng chứa form nằm chính giữa */
export async function AuthPage({
  mode,
  next,
}: {
  mode: "login" | "register";
  /** Xong thì đi đâu, "/" là trang chủ */
  next: string;
}) {
  const me = await getCurrentUser();
  if (me) redirect(pathFor(me.role, next)); // đăng nhập rồi thì không cần vào đây nữa
  const { title, note, question, other } = TEXT[mode];
  return (
    <div className="relative flex min-h-svh flex-col bg-ink">
      <Image
        src={photoUrl(PHOTO, true)}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-b from-ink/60 via-ink/25 to-ink/45" />
      {/* data-clear: logo đổi sang màu trắng cho nổi trên ảnh */}
      <header
        data-clear
        className="group/header relative flex items-center justify-between px-5 py-5 md:px-10"
      >
        <Logo />
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-brand-soft hover:text-brand"
        >
          <House size={18} aria-hidden />
          Về trang chủ
        </Link>
      </header>
      <main className="relative grid grow place-items-center px-4.5 pt-2 pb-14">
        <div className="w-full max-w-110 rounded-[1.75rem] bg-white px-9 py-9 shadow-2xl shadow-ink/50">
          <h1 className="text-3xl">{title}</h1>
          <p className="mt-1.5 mb-6">{note}</p>
          <AuthForm mode={mode} next={next} />
          <p className="mt-6 border-t border-line pt-5 text-center">
            {question}{" "}
            <Link
              href={
                next === "/"
                  ? other.href
                  : `${other.href}?tiep=${encodeURIComponent(next)}`
              }
              className="font-semibold text-brand underline-offset-4 hover:underline"
            >
              {other.label}
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
