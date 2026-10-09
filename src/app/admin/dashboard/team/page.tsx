import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { TeamOverview } from "@/components/dashboard/admin/team/TeamOverview";

export const metadata: Metadata = {
  title: "Team Management — JustVanIt Admin",
  description: "Manage JustVanIt team members and their roles.",
};

export default async function AdminTeamPage(props: PageProps<"/admin/dashboard/team">) {
  const searchParams = await props.searchParams;
  const hasData = searchParams.empty !== "1";

  return (
    <AdminDashboardShell active="Team Management">
      <TeamOverview hasData={hasData} />
    </AdminDashboardShell>
  );
}
