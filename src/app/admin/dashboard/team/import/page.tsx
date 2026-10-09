import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { AddTeamMember } from "@/components/dashboard/admin/team/AddTeamMember";

export const metadata: Metadata = { title: "Import Team Members — JustVanIt Admin" };

export default function AdminImportTeamPage() {
  return (
    <AdminDashboardShell active="Team Management">
      <AddTeamMember initialMode="csv" />
    </AdminDashboardShell>
  );
}
