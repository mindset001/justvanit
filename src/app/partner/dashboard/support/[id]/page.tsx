import type { Metadata } from "next";
import { PartnerDashboardShell } from "@/components/dashboard/partner/PartnerDashboardShell";
import { TicketConversation } from "@/components/dashboard/partner/support/TicketConversation";

export async function generateMetadata(
  props: PageProps<"/partner/dashboard/support/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  return { title: `Ticket ${id} — JustVanIt Partner` };
}

export default async function SupportTicketPage(props: PageProps<"/partner/dashboard/support/[id]">) {
  const { id } = await props.params;

  return (
    <PartnerDashboardShell active="Help & Support Centre">
      <TicketConversation ticketId={id} />
    </PartnerDashboardShell>
  );
}
