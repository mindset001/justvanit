import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { AdminOrderDetail } from "@/components/dashboard/admin/partners/AdminOrderDetail";
import { getManagedPartner } from "@/lib/adminPartners";
import { getManagedJob } from "@/lib/movingManagement";

export async function generateMetadata(
  props: PageProps<"/admin/dashboard/partners/[id]/orders/[orderId]">
): Promise<Metadata> {
  const { orderId } = await props.params;
  const job = getManagedJob(orderId);
  return { title: job ? `${job.trackingId} — JustVanIt Admin` : "Moving Order" };
}

export default async function AdminOrderDetailPage(
  props: PageProps<"/admin/dashboard/partners/[id]/orders/[orderId]">
) {
  const { id, orderId } = await props.params;
  const partner = getManagedPartner(id);
  const job = getManagedJob(orderId);

  if (!partner || !job) notFound();

  return (
    <AdminDashboardShell active="Partners Management">
      <AdminOrderDetail partnerId={partner.profile.id} job={job} />
    </AdminDashboardShell>
  );
}
