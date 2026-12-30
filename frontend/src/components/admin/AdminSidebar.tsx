import { Logo } from "@/components/Logo";
import { AdminNav } from "./AdminNav";

/** Thanh bên trái của trang quản trị, đứng yên khi cuộn. data-clear: logo đổi sang màu trắng, --text-sm: chữ các mục to hơn bên phải 1px */
export function AdminSidebar() {
  return (
    <aside
      data-clear
      className="group/header bg-ink text-white [--text-sm:0.875rem] lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto"
    >
      <div className="flex h-18 items-center border-b border-white/15 px-4">
        <Logo href="/quan-ly" note="Quản trị web" />
      </div>
      <AdminNav />
    </aside>
  );
}
