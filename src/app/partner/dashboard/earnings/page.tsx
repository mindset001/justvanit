import type { Metadata } from "next";
import { PartnerDashboardShell } from "@/components/dashboard/partner/PartnerDashboardShell";
import { EarningsPage } from "@/components/dashboard/partner/earnings/EarningsPage";

export const metadata: Metadata = {
  title: "Earnings — JustVanIt Partner",
  description: "Track your earnings, payouts, and transaction history.",
};

export default function PartnerEarningsPage() {
  return (
    <PartnerDashboardShell active="Earnings">
      <EarningsPage />
    </PartnerDashboardShell>
  );
}
