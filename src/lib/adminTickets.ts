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

// Aggregate figures for the whole inbox. The table only holds a sample of tickets.
export const TICKET_SUMMARY = {
  total: { count: 529, change: "+15%" },
  new: { count: 20 },
  active: { count: 9 },
  resolved: { count: 500 },
};

const SUPPORT_AGENT = "Alice Johnson";

function conversation(userName: string, status: TicketStatus): Message[] {
  const opening: Message = {
    author: userName,
    role: "customer",
    timestamp: "2024-01-15 14:30",
    text: "Hi, I'm really frustrated with how my apartment move was handled. The staff were unprofessional and didn't follow through on their commitments. Can someone help me address this?",
    attachment: "screenshot-error.png",
  };
  if (status === "New") return [opening];

  const thread: Message[] = [
    opening,
    {
      author: SUPPORT_AGENT,
      role: "support",
      timestamp: "2024-01-15 15:15",
      text: "Hello! Thanks for reaching out. I'm sorry to hear about your experience during the move. Let me look into this for you. Could you provide more details about what happened?",
    },
    {
      author: userName,
      role: "customer",
      timestamp: "2024-01-15 15:45",
      text: "I had issues with the movers not showing up on time and being careless with my belongings. I expected better service, especially since I paid for a premium package.",
    },
    {
      author: SUPPORT_AGENT,
      role: "support",
      timestamp: "2024-01-15 16:45",
      text: "I appreciate you sharing that with me. I'll investigate this matter further. Can you let me know the date of your move and any specific incidents that stood out?",
    },
  ];
  if (status === "Active") return thread;

  return [
    ...thread,
    {
      author: SUPPORT_AGENT,
      role: "support",
      timestamp: "2024-01-16 09:10",
      text: "Thank you for the details. We've raised this with the moving partner and arranged a partial refund. This ticket is now resolved, but reply here if you need anything else.",
    },
  ];
}

const ticket = (
  id: string,
  subject: string,
  status: TicketStatus,
  handler: string | null,
  date: string,
  overrides: Partial<AdminTicket> = {}
): AdminTicket => {
  const userName = overrides.userName ?? "John Doe";
  return {
    id,
    userName,
    userId: "Unl09372",
    customerId: "CUST-001234",
    email: "item8@email.com",
    phone: "+234 801 234 5678",
    subject,
    handler,
    status,
    date,
    createdAt: "2024-01-15 14:30",
    lastUpdate: status === "Resolved" ? "2024-01-16 09:10" : "2024-01-15 16:45",
    messages: conversation(userName, status),
    ...overrides,
  };
};

export const ADMIN_TICKETS: AdminTicket[] = [
  ticket("Tktj937y9629929r6y", "Payment Processing Issue", "Resolved", "Emeka Agu", "2026-01-22"),
  ticket("TZ3946U19", "Payment Processing Issue", "New", null, "2026-01-22"),
  ticket("TX380273094u88", "Payment Processing Issue", "Active", "Favi Ayomide", "2026-01-22"),
  ticket("Tkt55a01c73b2d9e4", "Payment Processing Issue", "New", null, "2026-01-22"),
  ticket("Tkt7b20e4d18c5f36a", "Staff Misconduct", "Active", "Emeka Agu", "2026-01-21", { userName: "Elizabeth Mei", userId: "Unl09411" }),
  ticket("Tkt19c8f62a0d4b7e5", "Damaged Furniture Claim", "Resolved", "Favi Ayomide", "2026-01-20", { userName: "Tom Walker", userId: "Unl09412" }),
  ticket("Tkt63e1a9b47c20d85", "Missing Appliances Report", "New", null, "2026-01-19", { userName: "Priya Nair", userId: "Unl09413" }),
  ticket("Tkt2d84c7f915ab036", "Refund Not Received", "Active", "Emeka Agu", "2026-01-18", { userName: "Liam O'Connor", userId: "Unl09414" }),
  ticket("Tkt90b3e56d1f7a284", "Late Arrival Complaint", "Resolved", "Favi Ayomide", "2026-01-17", { userName: "Sophie Turner", userId: "Unl09415" }),
  ticket("Tkt48f7d2a63e91c05", "Incorrect Quote Charged", "New", null, "2026-01-16", { userName: "Marcus Bell", userId: "Unl09416" }),
];

export function getAdminTicket(id: string) {
  return ADMIN_TICKETS.find((t) => t.id === id);
}
