import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { RoleEditor } from "@/components/dashboard/admin/roles/RoleEditor";
import { getRole } from "@/lib/adminRoles";

export const metadata: Metadata = { title: "Edit Role — JustVanIt Admin" };

export default async function AdminEditRolePage(props: PageProps<"/admin/dashboard/roles/[id]/edit">) {
  const { id } = await props.params;
  const role = getRole(id);

  if (!role) notFound();

  return (
    <AdminDashboardShell active="Role Management">
      <RoleEditor role={role} />
    </AdminDashboardShell>
  );
}
