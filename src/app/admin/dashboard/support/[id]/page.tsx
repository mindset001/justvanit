import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboardShell } from "@/components/dashboard/admin/AdminDashboardShell";
import { TicketDetail } from "@/components/dashboard/admin/support/TicketDetail";
import { getAdminTicket } from "@/lib/adminTickets";

export async function generateMetadata(props: PageProps<"/admin/dashboard/support/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const ticket = getAdminTicket(id);
  return { title: ticket ? `TICKET-${ticket.id} — JustVanIt Admin` : "Support Ticket" };
}

export default async function AdminTicketPage(props: PageProps<"/admin/dashboard/support/[id]">) {
  const { id } = await props.params;
  const ticket = getAdminTicket(id);

  if (!ticket) notFound();

  return (
    <AdminDashboardShell active="Help & Support Centre">
      <TicketDetail ticket={ticket} />
    </AdminDashboardShell>
  );
}
