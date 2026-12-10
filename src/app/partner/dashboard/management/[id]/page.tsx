import type { Metadata } from "next";
import { PartnerDashboardShell } from "@/components/dashboard/partner/PartnerDashboardShell";
import { MovingJobDetail } from "@/components/dashboard/partner/management/MovingJobDetail";

export async function generateMetadata(
  props: PageProps<"/partner/dashboard/management/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  return { title: `Job ${id} — JustVanIt Partner` };
}

export default async function MovingJobDetailPage(
  props: PageProps<"/partner/dashboard/management/[id]">
) {
  const { id } = await props.params;

  return (
    <PartnerDashboardShell active="Moving Management">
      <MovingJobDetail jobId={id} />
    </PartnerDashboardShell>
  );
}
