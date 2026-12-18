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

// No backend endpoint exists yet; stays empty until one does.
export const FEED_EVENTS: FeedEvent[] = [];

export const DRAFTS: Draft[] = [];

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

export const DEFAULT_RECIPIENTS = 0;

// No backend endpoint exists yet to size an audience; stays zeroed until one does.
export function estimateRecipients(_userType: string, _region: string) {
  return 0;
}

export const MEDIA_EXTENSIONS = ["psd", "jpg", "jpeg", "svg", "png", "mp3", "mp4", "doc", "pdf"];
export const MEDIA_MAX_BYTES = 20 * 1024 * 1024;

export function validateMedia(file: { name: string; size: number }): string | null {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!MEDIA_EXTENSIONS.includes(ext)) return `${file.name} isn't a supported format.`;
  if (file.size > MEDIA_MAX_BYTES) return `${file.name} is larger than 20MB.`;
  return null;
}

// No backend endpoint exists yet; stays zeroed/empty until one does.
export const ANALYTICS = {
  totalSent: { value: "0", change: "" },
  deliveryRate: { value: "0%", change: "" },
  openRate: { value: "0%", change: "" },
  engagementRate: { value: "0%", change: "" },
  trend: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    delivered: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    opened: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  channels: [] as { label: string; percent: number; color: string }[],
  totalDelivered: "0",
};
