import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { PartnerHeroPanel } from "@/components/landing/PartnerHeroPanel";

export const metadata: Metadata = {
  title: "Reset Password — JustVanIt",
  description: "Choose a new password for your JustVanIt account.",
};

export default function ResetPasswordPage() {
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-14 sm:px-10 lg:px-16">
        {/* useSearchParams (for the ?token= from the reset email) needs a Suspense boundary. */}
        <Suspense fallback={null}>
          <ResetPasswordForm />
        </Suspense>
      </div>
      <PartnerHeroPanel />
    </div>
  );
}
