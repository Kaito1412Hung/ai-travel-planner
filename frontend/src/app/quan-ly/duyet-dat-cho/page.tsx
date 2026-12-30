import type { Metadata } from "next";
import { AdminHeading } from "@/components/admin/AdminHeading";
import { AdminPage } from "@/components/admin/AdminPage";

export const metadata: Metadata = { title: "Duyệt đặt chỗ" };

/** Mới có khung trang. Khi khách đặt chỗ được thì danh sách chờ duyệt nằm ở đây */
export default function BookingsPage() {
  return (
    <AdminPage>
      <AdminHeading title="Duyệt đặt chỗ" />
      <p className="mt-5 rounded-2xl border border-line bg-white px-6 py-16 text-center">
        Chưa có lượt đặt chỗ nào
      </p>
    </AdminPage>
  );
}
