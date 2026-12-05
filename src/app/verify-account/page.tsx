import type { Metadata } from "next";
import { Suspense } from "react";
import { VerifyAccountForm } from "@/components/auth/VerifyAccountForm";
import { PartnerHeroPanel } from "@/components/landing/PartnerHeroPanel";

export const metadata: Metadata = {
  title: "Verify Your Account — JustVanIt",
  description: "Enter the one-time code sent to your email to activate your JustVanIt account.",
};

export default function VerifyAccountPage() {
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-14 sm:px-10 lg:px-16">
        {/* useSearchParams (for the ?email= prefill) needs a Suspense boundary in the App Router. */}
        <Suspense fallback={null}>
          <VerifyAccountForm />
        </Suspense>
      </div>
      <PartnerHeroPanel />
    </div>
  );
}
