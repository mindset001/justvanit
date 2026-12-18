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

// No backend endpoint exists yet; stays zeroed/empty until one does.
export const CUSTOMER_SUMMARY = {
  customers: { count: 0, previous: 0, change: "" },
  outlays: { amount: 0, higherBy: 0, change: "" },
  jobOrders: { count: 0 },
};

export const CUSTOMER_ORDER_IDS: string[] = [];

export const ADMIN_CUSTOMERS: AdminCustomer[] = [];

export const customerName = (c: AdminCustomer) => `${c.firstName} ${c.lastName}`;

export function getAdminCustomer(id: string) {
  return ADMIN_CUSTOMERS.find((c) => c.id === id);
}
