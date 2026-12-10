import { api } from "./client";

// ============================================================================================
// UNVERIFIED — every field name below is inferred, not confirmed against the live API.
//
// All 5 endpoints here (`/api/partner/jobs`, `/api/partner/jobs/{id}`, its `/cancel` and
// `/complete` actions, and `/receipt`) are typed as a bare `object` in the live OpenAPI spec
// (no real DTOs), and every one requires a valid partner bearer token even to see a validation
// error, so there's no way to glean real field names without one.
//
// The casing below follows the one pattern confirmed across every properly-typed JSON endpoint
// in this API (auth, quote, accept-quote, publicReference): plain camelCase. The field names
// otherwise mirror the previous dummy `ManagedJob` shape this feature's UI already expected
// (`src/lib/movingManagement.ts`, still used as-is by the admin dashboard, which has no backend
// endpoint of its own for job/order management).
//
// `ManagedJob` (detail) is assumed richer than `ManagedJobSummary` (list item), following the
// common REST pattern of a lighter list vs. a fuller detail response — unconfirmed. Once a real
// partner token is available, verify each shape against the live response/validation errors and
// update this file — remove this notice once confirmed.
// ============================================================================================

export type JobStatus = "active" | "completed" | "cancelled";

export type ManagedJobSummary = {
  id: string;
  trackingId: string;
  date: string;
  from: string;
  to: string;
  status: JobStatus;
  listNetPayout: number | null;
};

export type ManagedJob = ManagedJobSummary & {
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

export type JobReceipt = {
  url?: string;
};

export function jobNetPayout(payment: ManagedJob["payment"]) {
  if (payment.platformFee === null || payment.insurancePremium === null || payment.vat === null) {
    return null;
  }
  return payment.grossQuotedAmount - payment.platformFee - payment.insurancePremium - payment.vat;
}

export const partnerJobsApi = {
  getJobs: (pageNumber = 1, pageSize = 50) =>
    api.getList<ManagedJobSummary>(`/api/partner/jobs?pageNumber=${pageNumber}&pageSize=${pageSize}`),

  getJob: (id: string) => api.get<ManagedJob>(`/api/partner/jobs/${id}`),

  cancelJob: (id: string, reason: string) => api.post<void>(`/api/partner/jobs/${id}/cancel`, { reason }),

  completeJob: (id: string) => api.post<void>(`/api/partner/jobs/${id}/complete`, {}),

  getJobReceipt: (id: string) => api.get<JobReceipt>(`/api/partner/jobs/${id}/receipt`),
};
