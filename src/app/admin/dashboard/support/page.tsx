import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { SupportOverview } from "@/components/dashboard/admin/support/SupportOverview";

export const metadata: Metadata = {
  title: "Help & Support Centre — JustVanIt Admin",
  description: "Attend to and track customer complaints.",
};

export default function AdminSupportPage() {
  return (
    <AdminDashboardShell active="Help & Support Centre">
      <SupportOverview />
    </AdminDashboardShell>
  );
}
