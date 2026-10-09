import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { AddTeamMember } from "@/components/dashboard/admin/team/AddTeamMember";

export const metadata: Metadata = { title: "Add Team Member — JustVanIt Admin" };

export default function AdminAddTeamMemberPage() {
  return (
    <AdminDashboardShell active="Team Management">
      <AddTeamMember />
    </AdminDashboardShell>
  );
}
