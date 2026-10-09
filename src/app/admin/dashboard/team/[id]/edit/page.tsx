import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { EditTeamMember } from "@/components/dashboard/admin/team/EditTeamMember";
import { getTeamMember } from "@/lib/adminTeam";

export const metadata: Metadata = { title: "Edit Team Member — JustVanIt Admin" };

export default async function AdminEditTeamMemberPage(props: PageProps<"/admin/dashboard/team/[id]/edit">) {
  const { id } = await props.params;
  const member = getTeamMember(id);

  if (!member) notFound();

  return (
    <AdminDashboardShell active="Team Management">
      <EditTeamMember member={member} />
    </AdminDashboardShell>
  );
}
