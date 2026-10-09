import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { JobOrderDetail } from "@/components/dashboard/admin/orders/JobOrderDetail";
import { getAdminOrder } from "@/lib/adminOrders";

export async function generateMetadata(props: PageProps<"/admin/dashboard/orders/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const order = getAdminOrder(id);
  return { title: order ? `${order.job.trackingId} — JustVanIt Admin` : "Job Order" };
}

export default async function AdminJobOrderPage(props: PageProps<"/admin/dashboard/orders/[id]">) {
  const { id } = await props.params;
  const order = getAdminOrder(id);

  if (!order) notFound();

  return (
    <AdminDashboardShell active="Order Management">
      <JobOrderDetail order={order} />
    </AdminDashboardShell>
  );
}
