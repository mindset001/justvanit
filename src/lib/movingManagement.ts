export type JobStatus = "active" | "completed" | "cancelled";

export type ManagedJob = {
  id: string;
  trackingId: string;
  date: string;
  from: string;
  to: string;
  status: JobStatus;
  listNetPayout: number | null;
  propertyType: string;
  floorLevel: string;
  elevator: boolean;
  parking: boolean;
  timeWindow: string;
  inventory: { label: string }[];
  eliteServices: string[];
  specialHandling: string;
  mediaCount: number;
  customerName: string;
  customerPhotoUrl: string;
  customerEmail?: string;
  customerPhone?: string;
  review?: { text: string; rating: number };
  payment: {
    grossQuotedAmount: number;
    platformFee: number | null;
    insurancePremium: number | null;
    vat: number | null;
  };
};

// No backend endpoint exists for moving jobs yet; stays empty until one does.
export const MANAGED_JOBS: ManagedJob[] = [];

export function getManagedJob(id: string) {
  return MANAGED_JOBS.find((j) => j.id === id);
}

export function jobNetPayout(payment: ManagedJob["payment"]) {
  if (payment.platformFee === null || payment.insurancePremium === null || payment.vat === null) {
    return null;
  }
  return payment.grossQuotedAmount - payment.platformFee - payment.insurancePremium - payment.vat;
}
