import type { Metadata } from "next";
import { AdminHeading } from "@/components/admin/AdminHeading";
import { AdminPage } from "@/components/admin/AdminPage";

export const metadata: Metadata = { title: "Phê duyệt" };

/** Mới có khung trang. Khi khách đặt chỗ được thì danh sách chờ duyệt nằm ở đây */
export default function ApprovalsPage() {
  return (
    <AdminPage>
      <AdminHeading title="Phê duyệt" />
      <p className="mt-5 rounded-2xl border border-line bg-white px-6 py-16 text-center">
        Chưa có yêu cầu nào cần duyệt
      </p>
    </AdminPage>
  );
}
