import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { TeamMemberDetail } from "@/components/dashboard/admin/team/TeamMemberDetail";
import { getTeamMember } from "@/lib/adminTeam";

export async function generateMetadata(props: PageProps<"/admin/dashboard/team/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const member = getTeamMember(id);
  return { title: member ? `${member.name} — JustVanIt Admin` : "Team Member" };
}

export default async function AdminTeamMemberPage(props: PageProps<"/admin/dashboard/team/[id]">) {
  const { id } = await props.params;
  const member = getTeamMember(id);

  if (!member) notFound();

  return (
    <AdminDashboardShell active="Team Management">
      <TeamMemberDetail member={member} />
    </AdminDashboardShell>
  );
}
