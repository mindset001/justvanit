import type { Metadata } from "next";
import { Award } from "lucide-react";
import { PartnerDashboardShell } from "@/components/dashboard/partner/PartnerDashboardShell";

export const metadata: Metadata = {
  title: "Monetization/ Badge — JustVanIt Partner",
};

export default function MonetizationPage() {
  return (
    <PartnerDashboardShell active="Monetization/ Badge">
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white px-4 py-24 text-center sm:px-6 shadow-sm ring-1 ring-zinc-100">
        <span className="flex size-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-500">
          <Award className="size-6" />
        </span>
        <p className="text-lg font-bold text-zinc-900">Monetization &amp; Badges Coming Soon</p>
        <p className="max-w-sm text-sm text-zinc-500">
          We&apos;re building tools to help you earn badges and unlock new monetization
          opportunities on JustVanIt. Check back soon.
        </p>
      </div>
    </PartnerDashboardShell>
  );
}
