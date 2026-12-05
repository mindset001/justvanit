import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { PartnerHeroPanel } from "@/components/landing/PartnerHeroPanel";

export const metadata: Metadata = {
  title: "Sign Up — JustVanIt",
  description: "Create a JustVanIt account to request moving quotes and track your move.",
};

export default function SignUpPage() {
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-14 sm:px-10 lg:px-16">
        <SignUpForm />
      </div>
      <PartnerHeroPanel />
    </div>
  );
}
