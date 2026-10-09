import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { CustomersOverview } from "@/components/dashboard/admin/customers/CustomersOverview";

export const metadata: Metadata = {
  title: "Customer Management — JustVanIt Admin",
  description: "Manage customers on the JustVanIt platform.",
};

export default function AdminCustomersPage() {
  return (
    <AdminDashboardShell active="Customer Management">
      <CustomersOverview />
    </AdminDashboardShell>
  );
}
