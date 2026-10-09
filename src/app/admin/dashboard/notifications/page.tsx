import type { Metadata } from "next";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { NotificationCentre } from "@/components/dashboard/admin/notifications/NotificationCentre";
import { NOTIFICATION_TAB_KEYS } from "@/lib/adminNotifications";

export const metadata: Metadata = {
  title: "Notification Centre — JustVanIt Admin",
  description: "Monitor system events and send notifications to users.",
};

export default async function AdminNotificationsPage(props: PageProps<"/admin/dashboard/notifications">) {
  const { tab } = await props.searchParams;
  const initialTab = NOTIFICATION_TAB_KEYS.find((key) => key === tab);

  return (
    <AdminDashboardShell active="Notifications" section="Notification">
      {/* Keyed so a redirect to another ?tab= remounts the client state instead of keeping the old tab. */}
      <NotificationCentre key={initialTab ?? "feed"} initialTab={initialTab} />
    </AdminDashboardShell>
  );
}
