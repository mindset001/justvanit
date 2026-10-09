import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { PartnerDetail } from "@/components/dashboard/admin/partners/PartnerDetail";
import { PARTNER_TAB_KEYS, getManagedPartner, type PartnerTab } from "@/lib/adminPartners";

export async function generateMetadata(props: PageProps<"/admin/dashboard/partners/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const partner = getManagedPartner(id);
  return { title: partner ? `${partner.profile.businessName} — JustVanIt Admin` : "Partner" };
}

export default async function AdminPartnerDetailPage(props: PageProps<"/admin/dashboard/partners/[id]">) {
  const { id } = await props.params;
  const { tab } = await props.searchParams;
  const partner = getManagedPartner(id);

  if (!partner) notFound();

  const initialTab = PARTNER_TAB_KEYS.find((key) => key === tab) satisfies PartnerTab | undefined;

  return (
    <AdminDashboardShell active="Partners Management">
      <PartnerDetail partner={partner} initialTab={initialTab} />
    </AdminDashboardShell>
  );
}
