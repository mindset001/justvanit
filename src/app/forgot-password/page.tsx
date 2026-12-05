import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { PartnerHeroPanel } from "@/components/landing/PartnerHeroPanel";

export const metadata: Metadata = {
  title: "Forgot Password — JustVanIt",
  description: "Reset the password for your JustVanIt account.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-14 sm:px-10 lg:px-16">
        <ForgotPasswordForm />
      </div>
      <PartnerHeroPanel />
    </div>
  );
}
