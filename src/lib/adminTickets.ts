import type { Message } from "./supportTickets";

export type TicketStatus = "New" | "Active" | "Resolved";

export type AdminTicket = {
  id: string;
  userName: string;
  userId: string;
  customerId: string;
  email: string;
  phone: string;
  subject: string;
  handler: string | null;
  status: TicketStatus;
  date: string; // YYYY-MM-DD
  createdAt: string;
  lastUpdate: string;
  messages: Message[];
};

export const TICKET_STATUSES: TicketStatus[] = ["New", "Active", "Resolved"];

// No backend endpoint exists yet; stays zeroed/empty until one does.
export const TICKET_SUMMARY = {
  total: { count: 0, change: "" },
  new: { count: 0 },
  active: { count: 0 },
  resolved: { count: 0 },
};

export const ADMIN_TICKETS: AdminTicket[] = [];

export function getAdminTicket(id: string) {
  return ADMIN_TICKETS.find((t) => t.id === id);
}
