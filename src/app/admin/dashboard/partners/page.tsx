import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { PartnersOverview } from "@/components/dashboard/admin/partners/PartnersOverview";

export const metadata: Metadata = {
  title: "Partners Management — JustVanIt Admin",
  description: "Manage moving partners on the JustVanIt platform.",
};

export default function AdminPartnersPage() {
  return (
    <AdminDashboardShell active="Partners Management">
      <PartnersOverview />
    </AdminDashboardShell>
  );
}
