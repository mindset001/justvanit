import { MANAGED_JOBS, type ManagedJob } from "./movingManagement";

export type OrderPartner = {
  name: string;
  avatar: "truck" | "initials";
  verified: boolean;
  fullyInsured: boolean;
  rating: number;
  email: string;
  phone: string;
};

export type AdminOrder = {
  job: ManagedJob;
  partner: OrderPartner;
  escrowStatus: string;
  payment: ManagedJob["payment"];
  // Set when the partner resubmitted a quote that differs from the original estimate.
  quote?: { estimated: number; resubmitted: number };
};

// No backend endpoint exists yet; stays zeroed/empty until one does.
export const ORDER_SUMMARY = {
  total: { count: 0, previous: 0, change: "" },
  completed: { count: 0, previous: 0, change: "" },
  active: { count: 0, resubmitted: 0, change: "" },
  earnings: { amount: 0, higherBy: 0, change: "" },
  cancelled: { count: 0 },
};

export const ADMIN_ORDERS: AdminOrder[] = MANAGED_JOBS.map((job) => ({
  job,
  partner: { name: "", avatar: "initials", verified: false, fullyInsured: false, rating: 0, email: "", phone: "" },
  escrowStatus: "",
  payment: job.payment,
}));

export function getAdminOrder(id: string) {
  return ADMIN_ORDERS.find((o) => o.job.id === id);
}
