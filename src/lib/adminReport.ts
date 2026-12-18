import { ADMIN_CUSTOMERS, customerName } from "./adminCustomers";
import { ADMIN_ORDERS } from "./adminOrders";
import { MANAGED_PARTNERS } from "./adminPartners";
import { TEAM_MEMBERS, TEAM_STATUS_LABEL } from "./adminTeam";
import { MONTHLY_JOBS_MONTHS } from "./adminReportMonths";
import type { ReportTable } from "./reportExport";

export type ReportType = "user" | "job" | "finance";
export type RangeKey = "7d" | "30d" | "quarter" | "ytd" | "custom";
export type PeriodKey = "all" | "7d" | "30d" | "quarter" | "6m" | "1y";

export const PERIODS: { key: PeriodKey; label: string; days: number | null }[] = [
  { key: "all", label: "All", days: null },
  { key: "7d", label: "Last 7 days", days: 7 },
  { key: "30d", label: "Last 30 days", days: 30 },
  { key: "quarter", label: "Last Quarter", days: 91 },
  { key: "6m", label: "Last 6 months", days: 182 },
  { key: "1y", label: "Last 1 Year", days: 365 },
];

// No backend endpoint exists yet; stays zeroed until one does.
export const REPORT_STATS = {
  totalUsers: { value: 0, change: "", previous: "" },
  customers: { value: 0, change: "", previous: "" },
  partners: { value: 0, change: "", previous: "" },
  team: { value: 0 },
  totalJobs: { value: 0, change: "", previous: "" },
  completed: { value: 0, change: "", previous: "" },
  active: { value: 0, change: "", pending: 0 },
  declined: 0,
  cancelled: 0,
  earnings: 0,
  profit: 0,
  payout: 0,
  escrow: 0,
};

export const REPORT_DEMAND: { label: string; percent: number; color: string; amount: number }[] = [];

// ---- Building the tables that get exported --------------------------------------------------

const maskEmail = (email: string) => {
  const [name, domain = ""] = email.split("@");
  return `${name.slice(0, 1)}***@${domain}`;
};
const maskPhone = (phone: string) => `***${phone.replace(/\D/g, "").slice(-3)}`;
const maskName = (name: string) => `${name.slice(0, 1)}***`;

export function metricTable(title: string, rows: [string, string | number, string?][]): ReportTable {
  return {
    title,
    columns: ["Metric", "Value", "Change vs last month"],
    rows: rows.map(([metric, value, change]) => [metric, value, change ?? ""]),
  };
}

const usersSummary = () =>
  metricTable("Users", [
    ["Total Users", REPORT_STATS.totalUsers.value, REPORT_STATS.totalUsers.change],
    ["Total Customers", REPORT_STATS.customers.value, REPORT_STATS.customers.change],
    ["Total Partners", REPORT_STATS.partners.value, REPORT_STATS.partners.change],
    ["Team Members", REPORT_STATS.team.value],
  ]);

const jobsSummary = () =>
  metricTable("Jobs", [
    ["Total Jobs", REPORT_STATS.totalJobs.value, REPORT_STATS.totalJobs.change],
    ["Completed Jobs", REPORT_STATS.completed.value, REPORT_STATS.completed.change],
    ["Active Jobs", REPORT_STATS.active.value, REPORT_STATS.active.change],
    ["Declined Jobs", REPORT_STATS.declined],
    ["Cancelled Jobs", REPORT_STATS.cancelled],
  ]);

const financeSummary = () =>
  metricTable("Financial Summary", [
    ["All Earnings (£)", REPORT_STATS.earnings],
    ["Profit (£)", REPORT_STATS.profit],
    ["Total Payout (£)", REPORT_STATS.payout],
    ["Escrow Held (£)", REPORT_STATS.escrow],
  ]);

const monthlyJobs = (monthly: [number, number, number][]): ReportTable => ({
  title: "Jobs by Month",
  columns: ["Month", "Active", "Completed", "Cancelled"],
  rows: monthly.map((values, i) => [MONTHLY_JOBS_MONTHS[i], ...values]),
});

const demand = (): ReportTable => ({
  title: "Demand Moving Services",
  columns: ["Service", "Share (%)", "Amount (£)"],
  rows: REPORT_DEMAND.map((d) => [d.label, d.percent, d.amount]),
});

const earningsByMonth = (earnings: { date: string; value: number }[]): ReportTable => ({
  title: "Earning Activity",
  columns: ["Date", "Earnings (£)"],
  rows: earnings.map((e) => [e.date, e.value]),
});

type Series = { monthly: [number, number, number][]; earnings: { date: string; value: number }[] };

// Everything shown on the Report page, for "Export All".
export function buildOverviewTables({ monthly, earnings }: Series): ReportTable[] {
  return [usersSummary(), jobsSummary(), financeSummary(), monthlyJobs(monthly), demand(), earningsByMonth(earnings)];
}

export function buildReportTables(
  type: ReportType,
  options: { maskPii: boolean; includePod: boolean },
  series: Series
): ReportTable[] {
  const { maskPii, includePod } = options;

  if (type === "user") {
    const rows: (string | number)[][] = [
      ...ADMIN_CUSTOMERS.map((c) => [
        "Customer",
        c.id,
        maskPii ? maskName(customerName(c)) : customerName(c),
        maskPii ? maskEmail(c.email) : c.email,
        maskPii ? maskPhone(c.phone) : c.phone,
        c.status,
        c.joinedAt,
      ]),
      ...MANAGED_PARTNERS.map(({ profile: p, accountStatus }) => [
        "Moving Partner",
        p.id,
        p.businessName,
        p.email,
        p.phone,
        accountStatus,
        p.registeredAt,
      ]),
      ...TEAM_MEMBERS.map((m) => ["Team Member", m.id, m.name, m.email, m.phone, TEAM_STATUS_LABEL[m.status], m.joinedAt]),
    ];
    return [
      usersSummary(),
      { title: "User Information", columns: ["Type", "ID", "Name", "Email", "Phone", "Status", "Joined"], rows },
    ];
  }

  if (type === "job") {
    const columns = ["Tracking ID", "Moving Date", "Status", "From", "To", "Moving Partner", "Customer", "Gross Quoted (£)", "Net Payout (£)"];
    const rows = ADMIN_ORDERS.map(({ job, partner, payment }) => [
      job.trackingId,
      job.date,
      job.status,
      job.from,
      job.to,
      partner.name,
      maskPii ? maskName(job.customerName) : job.customerName,
      payment.grossQuotedAmount,
      job.listNetPayout ?? 0,
      ...(includePod ? [`${job.mediaCount} media files`] : []),
    ]);
    return [
      jobsSummary(),
      monthlyJobs(series.monthly),
      { title: "Job Orders", columns: includePod ? [...columns, "Proof of Delivery"] : columns, rows },
    ];
  }

  return [financeSummary(), demand(), earningsByMonth(series.earnings)];
}

// ---- Date ranges and estimates for the generator ---------------------------------------------

export const isoDate = (d: Date) => {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export function rangeDates(range: Exclude<RangeKey, "custom">, now = new Date()) {
  const end = new Date(now);
  const start = new Date(now);
  if (range === "7d") start.setDate(start.getDate() - 7);
  else if (range === "30d") start.setDate(start.getDate() - 30);
  else if (range === "quarter") {
    start.setMonth(Math.floor(start.getMonth() / 3) * 3, 1);
  } else start.setMonth(0, 1);
  return { start: isoDate(start), end: isoDate(end) };
}

// No backend endpoint exists yet to size an export; stays zeroed until one does.
export function estimateReport(_type: ReportType, _start: string, _end: string) {
  return { records: 0, size: "0 KB" };
}

