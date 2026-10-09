import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { KycOverview } from "@/components/dashboard/admin/kyc/KycOverview";

export const metadata: Metadata = {
  title: "KYC — JustVanIt Admin",
  description: "Review and verify moving partner applications.",
};

export default function AdminKycPage() {
  return (
    <AdminDashboardShell active="KYC">
      <KycOverview />
    </AdminDashboardShell>
  );
}
