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

// Aggregate figures for the whole platform. The list only holds a sample of orders.
export const ORDER_SUMMARY = {
  total: { count: 300, previous: 250, change: "12.5%" },
  completed: { count: 300, previous: 250, change: "12.5%" },
  active: { count: 45, resubmitted: 5, change: "12.5%" },
  earnings: { amount: 520000.25, higherBy: 2000, change: "12.5%" },
  cancelled: { count: 12 },
};

const PARTNERS: OrderPartner[] = [
  {
    name: "Prime Mover Ltd",
    avatar: "truck",
    verified: true,
    fullyInsured: true,
    rating: 4.9,
    email: "primemoverltd.outmail.uk",
    phone: "+442 586 2794",
  },
  {
    name: "Delly Moving Ltd",
    avatar: "initials",
    verified: true,
    fullyInsured: true,
    rating: 4.9,
    email: "dellymovingltd@outlook.com",
    phone: "+441 5985 55446",
  },
];

// The second active order carries a resubmitted quote.
const RESUBMITTED_ORDER_ID = "jv-88291-active-2";

export const ADMIN_ORDERS: AdminOrder[] = MANAGED_JOBS.map((job, i) => {
  const order: AdminOrder = {
    job,
    partner: PARTNERS[i % PARTNERS.length],
    escrowStatus: "Payment Secured",
    payment: job.payment,
  };
  return job.id === RESUBMITTED_ORDER_ID
    ? {
        ...order,
        quote: { estimated: 420, resubmitted: 650 },
        payment: { grossQuotedAmount: 650, platformFee: 40.8, insurancePremium: 5, vat: 25 },
      }
    : order;
});

export function getAdminOrder(id: string) {
  return ADMIN_ORDERS.find((o) => o.job.id === id);
}
