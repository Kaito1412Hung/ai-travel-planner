import type { Metadata } from "next";
import { AdminHeading } from "@/components/admin/AdminHeading";
import { AdminPage } from "@/components/admin/AdminPage";

export const metadata: Metadata = { title: "Danh mục" };

/** Mới có khung trang, phần cấu hình danh mục làm sau */
export default function CategoriesPage() {
  return (
    <AdminPage>
      <AdminHeading title="Danh mục" />
      <p className="mt-5 rounded-2xl border border-line bg-white px-6 py-16 text-center">
        Chưa có danh mục nào
      </p>
    </AdminPage>
  );
}
