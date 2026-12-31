import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/AdminPage";
import { PermissionTable } from "@/components/admin/PermissionTable";
import { getPermissions, getRoles } from "@/lib/session";

export const metadata: Metadata = { title: "Quyền" };

export default function PermissionsPage() {
  return (
    <AdminPage>
      <Permissions />
    </AdminPage>
  );
}

/** Tách riêng để chỉ chạy khi AdminPage đã cho vào */
async function Permissions() {
  const [permissions, roles] = await Promise.all([
    getPermissions(),
    getRoles(),
  ]);
  return <PermissionTable permissions={permissions} roles={roles} />;
}
