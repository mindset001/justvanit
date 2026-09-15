import type { Metadata } from "next";
import { PartnerDashboardShell } from "@/components/dashboard/partner/PartnerDashboardShell";
import { ReviewsPage } from "@/components/dashboard/partner/reviews/ReviewsPage";

export const metadata: Metadata = {
  title: "Review & Rating — JustVanIt Partner",
  description: "See your performance metrics and customer reviews.",
};

export default function PartnerReviewsPage() {
  return (
    <PartnerDashboardShell active="Review & Rating">
      <ReviewsPage />
    </PartnerDashboardShell>
  );
}
