import { formatLongDate } from "./kyc";

export type NotificationTab = "feed" | "compose" | "analytics" | "draft";
export const NOTIFICATION_TAB_KEYS: NotificationTab[] = ["feed", "compose", "analytics", "draft"];

export type Severity = "critical" | "high" | "info";

export type FeedEvent = {
  id: string;
  severity: Severity;
  title: string;
  description: string;
  reference?: string;
  source?: { name: string; initials: string };
  time: string;
  daysAgo: number;
};

export type Channel = "push" | "email" | "sms";

export type Draft = {
  id: string;
  daysAgo: number;
  time: string;
  channel: Channel;
  userType: string;
  region: string;
  internalTitle: string;
  header: string;
  subHeader: string;
  description: string;
};

export const SEVERITY_LABEL: Record<Severity, string> = { critical: "CRITICAL", high: "HIGH", info: "INFO" };

export const FEED_EVENTS: FeedEvent[] = [
  {
    id: "evt-1",
    severity: "critical",
    title: "Database Connection Failed",
    description:
      "Primary replica in us-east-1 disconnected. Automatic failover initiated but degraded performance expected for the next 5 minutes.",
    reference: "ERR-9921",
    source: { name: "System (Automated)", initials: "SA" },
    time: "10:42 AM",
    daysAgo: 0,
  },
  {
    id: "evt-2",
    severity: "high",
    title: "High Rate of Payment Failures",
    description:
      "Detected a 45% spike in declined transactions via Stripe gateway in the last hour. Investigating potential API rate limits.",
    reference: "FIN-4012",
    source: { name: "Stripe Gateway", initials: "SG" },
    time: "09:15 AM",
    daysAgo: 0,
  },
  {
    id: "evt-3",
    severity: "high",
    title: "Payout Batch Delayed",
    description: "The weekly partner payout batch is running two hours late because of a bank processing window.",
    reference: "FIN-4008",
    source: { name: "Stripe Gateway", initials: "SG" },
    time: "09:15 AM",
    daysAgo: 1,
  },
  {
    id: "evt-4",
    severity: "info",
    title: "New Moving Partner Registration",
    description: "Delly Moving Ltd successfully completed onboarding.",
    time: "08:05 AM",
    daysAgo: 1,
  },
  {
    id: "evt-5",
    severity: "info",
    title: "New Moving Partner Registration",
    description: "Jvaris Logistics Int successfully completed onboarding.",
    time: "08:05 AM",
    daysAgo: 1,
  },
];

const draft = (id: string, daysAgo: number, header: string, description: string, overrides: Partial<Draft> = {}): Draft => ({
  id,
  daysAgo,
  time: "09:15 AM",
  channel: "email",
  userType: "All Users",
  region: "All Regions",
  internalTitle: header,
  header,
  subHeader: "",
  description,
  ...overrides,
});

export const DRAFTS: Draft[] = [
  draft(
    "draft-1",
    0,
    "Special Announcement",
    "Special offer for all users! all customers that books a moving within the next 30days get a 45% discount on the moving fee for moving within the North London to celebrate Arsenal Wins ##Gunner.",
    { userType: "Customers", region: "London" }
  ),
  draft(
    "draft-2",
    0,
    "Maintenance Window Notice",
    "We will be carrying out scheduled maintenance this Sunday between 01:00 and 03:00. Bookings may be briefly unavailable.",
    { channel: "push" }
  ),
  draft(
    "draft-3",
    0,
    "Partner Payout Update",
    "Payouts for completed jobs are now released within 24 hours of customer confirmation.",
    { userType: "Moving Partners" }
  ),
  draft(
    "draft-4",
    1,
    "Holiday Discount Offer",
    "Book your move before the end of the month and enjoy a seasonal discount on all residential moves.",
    { channel: "sms", userType: "Customers" }
  ),
  draft(
    "draft-5",
    1,
    "New Feature Release",
    "You can now compare quotes side by side and track your move in real time from your dashboard.",
    { userType: "Customers" }
  ),
];

export function getDraft(id: string) {
  return DRAFTS.find((d) => d.id === id);
}

// Feed and drafts are grouped by day relative to today, so the labels are computed rather than stored.
export function dayLabel(daysAgo: number, now = new Date()) {
  const d = new Date(now);
  d.setDate(d.getDate() - daysAgo);
  const pad = (n: number) => String(n).padStart(2, "0");
  const long = formatLongDate(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`).replace(",", "");
  return `${daysAgo === 0 ? "Today" : daysAgo === 1 ? "Yesterday" : ""}${daysAgo <= 1 ? ", " : ""}${long}`;
}

export const USER_TYPES = ["All Users", "Customers", "Moving Partners", "Team Members"];
export const REGIONS = ["All Regions", "London", "Manchester", "Newcastle", "Bristol", "Birmingham"];

const AUDIENCE_SIZE: Record<string, number> = {
  "All Users": 15580,
  Customers: 12320,
  "Moving Partners": 3260,
  "Team Members": 10,
};
const REGION_SHARE: Record<string, number> = {
  "All Regions": 1,
  London: 0.5,
  Manchester: 0.2,
  Newcastle: 0.1,
  Bristol: 0.1,
  Birmingham: 0.1,
};
export const DEFAULT_RECIPIENTS = 14208;

// A rough estimate until audiences come from the API.
export function estimateRecipients(userType: string, region: string) {
  if (!userType && !region) return DEFAULT_RECIPIENTS;
  const base = AUDIENCE_SIZE[userType] ?? AUDIENCE_SIZE["All Users"];
  const share = REGION_SHARE[region] ?? 1;
  return userType === "Team Members" ? base : Math.round(base * share);
}

export const MEDIA_EXTENSIONS = ["psd", "jpg", "jpeg", "svg", "png", "mp3", "mp4", "doc", "pdf"];
export const MEDIA_MAX_BYTES = 20 * 1024 * 1024;

export function validateMedia(file: { name: string; size: number }): string | null {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!MEDIA_EXTENSIONS.includes(ext)) return `${file.name} isn't a supported format.`;
  if (file.size > MEDIA_MAX_BYTES) return `${file.name} is larger than 20MB.`;
  return null;
}

export const ANALYTICS = {
  totalSent: { value: "2,000", change: "+15%" },
  deliveryRate: { value: "98.5%", change: "+0.5%" },
  openRate: { value: "45.2%", change: "-12%" },
  engagementRate: { value: "12.54%", change: "+15%" },
  trend: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    delivered: [700, 500, 900, 4000, 1200, 900, 4600, 3200, 3900, 3300, 1100, 1800],
    opened: [400, 250, 500, 1800, 700, 500, 3800, 1300, 2100, 1500, 600, 1200],
  },
  channels: [
    { label: "Email", percent: 55, color: "#2563eb" },
    { label: "Push Notification", percent: 30, color: "#18181b" },
    { label: "SMS", percent: 15, color: "#bfdbfe" },
  ],
  totalDelivered: "1.2M",
};
