import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { CustomerDetail } from "@/components/dashboard/admin/customers/CustomerDetail";
import { CUSTOMER_TAB_KEYS, customerName, getAdminCustomer } from "@/lib/adminCustomers";

export async function generateMetadata(props: PageProps<"/admin/dashboard/customers/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const customer = getAdminCustomer(id);
  return { title: customer ? `${customerName(customer)} — JustVanIt Admin` : "Customer" };
}

export default async function AdminCustomerDetailPage(props: PageProps<"/admin/dashboard/customers/[id]">) {
  const { id } = await props.params;
  const { tab } = await props.searchParams;
  const customer = getAdminCustomer(id);

  if (!customer) notFound();

  const initialTab = CUSTOMER_TAB_KEYS.find((key) => key === tab);

  return (
    <AdminDashboardShell active="Customer Management">
      <CustomerDetail customer={customer} initialTab={initialTab} />
    </AdminDashboardShell>
  );
}
