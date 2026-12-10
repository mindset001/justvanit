import type { Metadata } from "next";
import { PartnerDashboardShell } from "@/components/dashboard/partner/PartnerDashboardShell";
import { MovingRequestDetail } from "@/components/dashboard/partner/requests/MovingRequestDetail";

export async function generateMetadata(
  props: PageProps<"/partner/dashboard/requests/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  return { title: `Moving Request ${id} — JustVanIt Partner` };
}

export default async function MovingRequestDetailPage(
  props: PageProps<"/partner/dashboard/requests/[id]">
) {
  const { id } = await props.params;

  return (
    <PartnerDashboardShell active="Moving Request">
      <MovingRequestDetail id={id} />
    </PartnerDashboardShell>
  );
}
