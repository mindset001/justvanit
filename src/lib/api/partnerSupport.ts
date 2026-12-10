import { api } from "./client";

// ============================================================================================
// UNVERIFIED — every field name below is inferred, not confirmed against the live API.
//
// All 4 endpoints here are typed as a bare `object` in the live OpenAPI spec (no real DTOs),
// and every one requires a valid partner bearer token even to see a validation error (confirmed
// pattern across this whole API — see the note in src/lib/api/partnerAccount.ts for the full
// reasoning). Field names below follow the existing dummy `SupportTicket`/`Message` shapes in
// src/lib/supportTickets.ts (kept for the admin-side dashboard, which has no backend endpoint),
// using the one confirmed casing convention across this API: plain camelCase.
//
// Dropped from the old dummy shape: `timeAgo` (a precomputed string) - the live ticket is
// expected to carry a real `createdAt` instead, with "time ago" computed client-side.
//
// Verify each shape against the live response once a real partner token is available, and
// remove this notice once confirmed.
// ============================================================================================

export type TicketMessage = {
  author: string;
  role: "customer" | "support";
  timestamp: string;
  text: string;
  attachment?: string;
};

export type SupportTicketSummary = {
  id: string;
  code: string;
  title: string;
  status: "Active" | "Resolved";
  createdAt: string;
  preview: string;
};

export type SupportTicketDetail = SupportTicketSummary & {
  messages: TicketMessage[];
};

export type CreateTicketPayload = {
  message: string;
};

export type AddTicketMessagePayload = {
  message: string;
};

export const partnerSupportApi = {
  getTickets: (status = "all", pageNumber = 1, pageSize = 10) =>
    api.getList<SupportTicketSummary>(
      `/api/partner/support/tickets?status=${encodeURIComponent(status)}&PageNumber=${pageNumber}&PageSize=${pageSize}`
    ),

  getTicket: (id: string) => api.get<SupportTicketDetail>(`/api/partner/support/tickets/${id}`),

  createTicket: (payload: CreateTicketPayload) =>
    api.post<SupportTicketDetail>("/api/partner/support/tickets", payload),

  addMessage: (id: string, payload: AddTicketMessagePayload) =>
    api.post<TicketMessage>(`/api/partner/support/tickets/${id}/messages`, payload),
};
