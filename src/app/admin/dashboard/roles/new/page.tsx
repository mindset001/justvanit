import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { RoleEditor } from "@/components/dashboard/admin/roles/RoleEditor";

export const metadata: Metadata = { title: "Create Role — JustVanIt Admin" };

export default function AdminCreateRolePage() {
  return (
    <AdminDashboardShell active="Role Management">
      <RoleEditor />
    </AdminDashboardShell>
  );
}
