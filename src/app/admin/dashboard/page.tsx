import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { AdminOverview } from "@/components/dashboard/admin/AdminOverview";

export const metadata: Metadata = {
  title: "Admin Dashboard — JustVanIt",
  description: "Platform overview for JustVanIt administrators.",
};

export default function AdminDashboardPage() {
  return (
    <AdminDashboardShell active="Overview">
      <AdminOverview />
    </AdminDashboardShell>
  );
}
