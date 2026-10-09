import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { OrdersOverview } from "@/components/dashboard/admin/orders/OrdersOverview";

export const metadata: Metadata = {
  title: "Order Management — JustVanIt Admin",
  description: "Track every moving job order on the JustVanIt platform.",
};

export default function AdminOrdersPage() {
  return (
    <AdminDashboardShell active="Order Management">
      <OrdersOverview />
    </AdminDashboardShell>
  );
}
