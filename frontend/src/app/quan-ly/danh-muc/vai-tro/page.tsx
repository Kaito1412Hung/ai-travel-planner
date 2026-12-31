import type { Metadata } from "next";
import { AdminHeading } from "@/components/admin/AdminHeading";
import { AdminPage } from "@/components/admin/AdminPage";
import { RoleTable } from "@/components/admin/RoleTable";
import { getRoles } from "@/lib/session";

export const metadata: Metadata = { title: "Vai trò" };

export default function RolesPage() {
  return (
    <AdminPage>
      <Roles />
    </AdminPage>
  );
}

/** Tách riêng để chỉ chạy khi AdminPage đã cho vào */
async function Roles() {
  const roles = await getRoles();
  return (
    <>
      <AdminHeading title="Vai trò" count={roles.length} />
      <RoleTable roles={roles} />
    </>
  );
}
