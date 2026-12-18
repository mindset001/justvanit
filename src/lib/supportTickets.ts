export type Message = {
  author: string;
  role: "customer" | "support";
  timestamp: string;
  text: string;
  attachment?: string;
};

export type SupportTicket = {
  id: string;
  code: string;
  title: string;
  status: "Active" | "Resolved";
  createdAt: string;
  preview: string;
  timeAgo: string;
  messages: Message[];
};

// No backend endpoint exists yet; stays empty until one does.
export const SUPPORT_TICKETS: SupportTicket[] = [];

export function getSupportTicket(id: string) {
  return SUPPORT_TICKETS.find((t) => t.id === id);
}
