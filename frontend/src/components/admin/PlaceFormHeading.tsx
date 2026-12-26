import { ArrowLeft } from "lucide-react";
import Link from "next/link";

/** Đường quay lại danh sách và tiêu đề của trang thêm, trang sửa */
export function PlaceFormHeading({ children }: { children: string }) {
  return (
    <div className="pt-8">
      <Link
        href="/quan-ly/dia-diem"
        className="inline-flex items-center gap-1.5 font-semibold text-brand underline-offset-4 hover:underline"
      >
        <ArrowLeft size={18} aria-hidden />
        Quản lý địa điểm
      </Link>
      <h1 className="mt-2 text-3xl wrap-anywhere">{children}</h1>
    </div>
  );
}
