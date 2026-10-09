import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { RolesOverview } from "@/components/dashboard/admin/roles/RolesOverview";

export const metadata: Metadata = {
  title: "Role Management — JustVanIt Admin",
  description: "Manage roles and permissions on the JustVanIt platform.",
};

export default async function AdminRolesPage(props: PageProps<"/admin/dashboard/roles">) {
  const searchParams = await props.searchParams;
  const hasData = searchParams.empty !== "1";

  return (
    <AdminDashboardShell active="Role Management">
      <RolesOverview hasData={hasData} />
    </AdminDashboardShell>
  );
}
