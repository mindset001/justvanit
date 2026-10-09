import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { NotificationComposer } from "@/components/dashboard/admin/notifications/NotificationComposer";
import { getDraft } from "@/lib/adminNotifications";

export const metadata: Metadata = { title: "Edit Draft — JustVanIt Admin" };

export default async function AdminEditDraftPage(props: PageProps<"/admin/dashboard/notifications/drafts/[id]">) {
  const { id } = await props.params;
  const draft = getDraft(id);

  if (!draft) notFound();

  return (
    <AdminDashboardShell active="Notifications" section="Notification">
      <NotificationComposer draft={draft} />
    </AdminDashboardShell>
  );
}
