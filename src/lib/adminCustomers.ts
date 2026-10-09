import type { PartnerAccountStatus } from "./adminPartners";

export type AdminCustomer = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  totalOutlays: number;
  totalOrders: number;
  joinedAt: string; // YYYY-MM-DD
  status: PartnerAccountStatus;
};

export const CUSTOMER_TAB_KEYS = ["details", "orders", "complaints"] as const;
export type CustomerTab = (typeof CUSTOMER_TAB_KEYS)[number];

// Aggregate figures for the whole customer base. The table only holds a sample of customers.
export const CUSTOMER_SUMMARY = {
  customers: { count: 300, previous: 250, change: "12.5%" },
  outlays: { amount: 520000.25, higherBy: 2000, change: "12.5%" },
  jobOrders: { count: 234 },
};

// Until orders come from the API, every customer shows the same three moving jobs.
export const CUSTOMER_ORDER_IDS = ["jv-88291-active-1", "jv-88291-completed-1", "jv-88291-cancelled-1"];

const customer = (
  id: string,
  firstName: string,
  lastName: string,
  totalOutlays: number,
  totalOrders: number,
  joinedAt: string,
  overrides: Partial<AdminCustomer> = {}
): AdminCustomer => ({
  id,
  firstName,
  lastName,
  email: `${firstName}${lastName}`.replace(/[^a-z0-9]/gi, "").toLowerCase() + "@gmail.com",
  phone: "+441 5985 55446",
  totalOutlays,
  totalOrders,
  joinedAt,
  status: "active",
  ...overrides,
});

export const ADMIN_CUSTOMERS: AdminCustomer[] = [
  customer("JVI09372", "Dan", "Johnson", 2220, 2, "2026-07-22"),
  customer("JVI-7KD28202", "Dan", "Johnson", 2961.93, 3, "2026-07-23", { email: "danjohnson@outlook.com" }),
  customer("JVI09411", "Ayomide", "Favi", 1480, 1, "2026-07-21"),
  customer("JVI09412", "Elizabeth", "Mei", 3410, 4, "2026-07-20"),
  customer("JVI09413", "Tom", "Walker", 860, 1, "2026-07-19"),
  customer("JVI09414", "Priya", "Nair", 2075, 2, "2026-07-18"),
  customer("JVI09415", "Liam", "O'Connor", 5120, 5, "2026-07-17"),
  customer("JVI09416", "Sophie", "Turner", 640, 1, "2026-07-16"),
  customer("JVI09417", "Marcus", "Bell", 1990, 2, "2026-07-15"),
  customer("JVI09418", "Hannah", "Clarke", 3775, 3, "2026-07-14"),
  customer("JVI09419", "Oluwaseun", "Adeyemi", 1210, 1, "2026-07-13"),
  customer("JVI09420", "Grace", "Hughes", 2840, 3, "2026-07-12"),
];

export const customerName = (c: AdminCustomer) => `${c.firstName} ${c.lastName}`;

export function getAdminCustomer(id: string) {
  return ADMIN_CUSTOMERS.find((c) => c.id === id);
}
