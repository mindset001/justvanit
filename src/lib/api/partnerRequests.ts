import { api } from "./client";

// ============================================================================================
// UNVERIFIED — every field name below is inferred, not confirmed against the live API.
//
// All 5 endpoints here (list/detail/accept/decline/quote) are typed as a bare `object` in the
// live OpenAPI spec (no real DTOs), and every one requires a valid partner bearer token even to
// see a validation error, so there's no way to glean real field names without one (same
// situation documented in src/lib/api/partnerAccount.ts — read that file for the fuller
// rationale).
//
// The casing below follows the one pattern confirmed across every properly-typed JSON endpoint
// in this API: plain camelCase. Field names otherwise mirror the UI's pre-existing dummy
// `MovingRequest` type (src/lib/movingRequests.ts), since matching what the UI already expects
// is the most defensible guess available. `status` is guessed as a lowercase literal union
// matching the dummy data's own "new" | "pending" | "declined" (the UI's tab filter depends on
// it), and `id` is guessed as the string the detail/accept/decline/quote routes take as {id}.
//
// Once a real partner token is available, verify each shape against the live response/validation
// errors and update this file - remove this notice once confirmed.
// ============================================================================================

export type MovingRequestStatus = "new" | "pending" | "declined";

export type InventoryItem = { label: string };

export type MovingRequestPayment = {
  estimatedAmount: number | null;
  resubmittedQuoteAmount: number | null;
  grossQuotedAmount: number;
  platformFee: number;
  insurancePremium: number;
  vat: number;
};

export type MovingRequest = {
  id: string;
  trackingId: string;
  date: string;
  from: string;
  to: string;
  estimatedPrice: number;
  quotedPrice: number | null;
  status: MovingRequestStatus;
  receivedOn: string;
  propertyType: string;
  floorLevel: string;
  elevator: boolean;
  parking: boolean;
  timeWindow: string;
  inventory: InventoryItem[];
  eliteServices: string[];
  specialHandling: string;
  mediaCount: number;
  customerName: string;
  customerPhotoUrl: string;
  payment: MovingRequestPayment;
};

export type SubmitQuotePayload = {
  amount: number;
};

export type DeclineRequestPayload = {
  reason: string;
};

export function netPayout(payment: MovingRequestPayment) {
  return payment.grossQuotedAmount - payment.platformFee - payment.insurancePremium - payment.vat;
}

export const partnerRequestsApi = {
  getRequests: (pageNumber = 1, pageSize = 50) =>
    api.getList<MovingRequest>(`/api/partner/requests?pageNumber=${pageNumber}&pageSize=${pageSize}`),

  getRequest: (id: string) => api.get<MovingRequest>(`/api/partner/requests/${id}`),

  acceptRequest: (id: string) => api.post<void>(`/api/partner/requests/${id}/accept`, {}),

  declineRequest: (id: string, payload: DeclineRequestPayload) =>
    api.post<void>(`/api/partner/requests/${id}/decline`, payload),

  submitQuote: (id: string, payload: SubmitQuotePayload) =>
    api.post<void>(`/api/partner/requests/${id}/quote`, payload),
};
