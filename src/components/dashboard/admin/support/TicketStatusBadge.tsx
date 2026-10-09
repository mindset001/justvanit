import type { TicketStatus } from "@/lib/adminTickets";

const TONE: Record<TicketStatus, string> = {
  New: "bg-red-50 text-red-500",
  Active: "bg-amber-50 text-amber-500",
  Resolved: "bg-emerald-50 text-emerald-600",
};

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1.5 text-sm font-medium ${TONE[status]}`}>{status}</span>
  );
}
