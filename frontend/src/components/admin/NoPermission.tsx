import { Lock } from "lucide-react";
import Link from "next/link";

/** Đã đăng nhập nhưng không phải admin mà gõ thẳng địa chỉ trang quản lý */
export function NoPermission() {
  return (
    <div className="py-24 text-center">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-soft text-brand">
        <Lock size={28} aria-hidden />
      </span>
      <h1 className="mt-5 text-3xl">Trang này chỉ dành cho admin</h1>
      <p className="mt-2 text-lg">Tài khoản của bạn không có quyền vào đây.</p>
      <Link href="/" className="btn-primary mt-6">
        Về trang chủ
      </Link>
    </div>
  );
}
