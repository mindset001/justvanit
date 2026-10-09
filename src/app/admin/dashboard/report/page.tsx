import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { ReportPage } from "@/components/dashboard/admin/report/ReportPage";

export const metadata: Metadata = {
  title: "Report Management — JustVanIt Admin",
  description: "Review platform metrics and export reports.",
};

export default function AdminReportPage() {
  return (
    <AdminDashboardShell active="Report">
      <ReportPage />
    </AdminDashboardShell>
  );
}
