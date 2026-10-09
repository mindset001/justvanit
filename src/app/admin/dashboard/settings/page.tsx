import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { SettingsPage } from "@/components/dashboard/admin/settings/SettingsPage";

export const metadata: Metadata = {
  title: "Account Settings — JustVanIt Admin",
  description: "Manage your admin profile and password.",
};

export default async function AdminSettingsPage(props: PageProps<"/admin/dashboard/settings">) {
  const { tab } = await props.searchParams;

  return (
    <AdminDashboardShell active="Settings" section="Account">
      <SettingsPage initialTab={tab === "password" ? "password" : "account"} />
    </AdminDashboardShell>
  );
}
