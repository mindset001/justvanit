import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { KycDetail } from "@/components/dashboard/admin/kyc/KycDetail";
import { getKycPartner } from "@/lib/kyc";

export async function generateMetadata(props: PageProps<"/admin/dashboard/kyc/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const partner = getKycPartner(id);
  return { title: partner ? `${partner.businessName} — JustVanIt Admin` : "Partner KYC" };
}

export default async function AdminKycDetailPage(props: PageProps<"/admin/dashboard/kyc/[id]">) {
  const { id } = await props.params;
  const partner = getKycPartner(id);

  if (!partner) notFound();

  return (
    <AdminDashboardShell active="KYC">
      <KycDetail partner={partner} />
    </AdminDashboardShell>
  );
}
