import { api } from "./client";

// ============================================================================================
// Tracking controller - mixed verification status.
//
// GET /api/tracking/validate is CONFIRMED live: an unknown trackingNumber returns HTTP 400 with
// the usual envelope ({isSuccess:false, message:"Not found", responseCode:"404"}) - checked
// directly against https://ikodex-001-site1.ctempurl.com. The success-path response shape is
// still unverified (no trackingNumber has ever resolved in testing).
//
// Everything else on this controller has ZERO schema in the live Swagger spec - request bodies
// and the dashboard response are all untyped `object` in the backend's own OpenAPI doc, and
// dashboard/review/complete require a customer Bearer token we don't have (same email-delivery
// outage blocking Partner auth - see partnerAccount.ts). Field names below are best-effort
// guesses from the endpoint descriptions and existing UI copy, not confirmed against the API.
// ============================================================================================

export type RequestTrackingRecoveryPayload = {
  email: string;
};

export type SubmitTrackingReviewPayload = {
  jobId: string;
  rating: number;
  comment: string;
  isAnonymous: boolean;
};

export type CompleteTrackingJobPayload = {
  jobId: string;
};

export const trackingApi = {
  validateTrackingNumber: (trackingNumber: string) =>
    api.get<void>(`/api/tracking/validate?trackingNumber=${encodeURIComponent(trackingNumber)}`),

  // UNVERIFIED - never fired against the live API (would email a real inbox, and the backend's
  // email delivery is confirmed broken anyway - see JustVanIt-API-Integration-Status.xlsx).
  requestTrackingRecovery: (payload: RequestTrackingRecoveryPayload) =>
    api.post<void>("/api/tracking/forgot-number", payload),

  // UNVERIFIED - no documented response schema at all, and no customer token available to probe
  // it. Returns `unknown` on purpose: nothing should assume a shape until this is checked live.
  getDashboard: (id: string) => api.get<unknown>(`/api/tracking/dashboard/${encodeURIComponent(id)}`),

  // UNVERIFIED - request body inferred from the endpoint's description ("job ID, rating, and
  // comments") plus the existing review form's fields.
  submitReview: (payload: SubmitTrackingReviewPayload) => api.post<void>("/api/tracking/review", payload),

  // UNVERIFIED - request body inferred from the endpoint's description ("the job ID"). No UI
  // currently calls this - see CompanyTab-style callers once a "mark complete" control exists.
  completeJob: (payload: CompleteTrackingJobPayload) => api.put<void>("/api/tracking/complete", payload),
};
