import type { Metadata } from "next";
import { PartnerDashboardShell } from "@/components/dashboard/partner/PartnerDashboardShell";
import { PartnerOverview } from "@/components/dashboard/partner/PartnerOverview";

export const metadata: Metadata = {
  title: "Partner Dashboard — JustVanIt",
  description: "Overview of your moving business on JustVanIt.",
};

export default function PartnerDashboardPage() {
  return (
    <PartnerDashboardShell active="Overview">
      <PartnerOverview />
    </PartnerDashboardShell>
  );
}
