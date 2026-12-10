import { api } from "./client";

// ============================================================================================
// UNVERIFIED — every field name below is inferred, not confirmed against the live API.
//
// All 3 endpoints here are typed as a bare `object` (or bare array) in the live OpenAPI spec (no
// real DTOs), and every one requires a valid partner bearer token even to see a validation
// error, so there's no way to glean real field names without one (same situation as
// src/lib/api/partnerAccount.ts - read that file's header for the full explanation).
//
// Casing follows the one confirmed convention across this API: plain camelCase. Field names
// otherwise follow the existing Earnings UI's own data shapes (EarningsPage.tsx's stat cards,
// EarningChart's `{ date, value }` point shape, and the dummy `Transaction` type this replaces).
//
// Per explicit user instruction, callers do NOT fall back to static/dummy data on failure -
// unlike partnerAccount.ts, a wrong guess here surfaces as a real error, not a silent fallback.
// Verify each shape against the live response once a real partner token is available, and
// remove this notice once confirmed.
// ============================================================================================

export type EarningsSummary = {
  allEarnings: number;
  totalNetEarning: number;
  netPayout: number;
  escrowHeld: number;
  changePercent: number | null;
};

export type EarningActivityPoint = {
  date: string;
  value: number;
};

export type Transaction = {
  jobId: string;
  type: string;
  amount: number;
  status: "Successful" | "Failed";
  date: string;
};

export const partnerEarningsApi = {
  getSummary: () => api.get<EarningsSummary>("/api/partner/earnings/summary"),

  getActivity: (year: number) =>
    api.getList<EarningActivityPoint>(`/api/partner/earnings/activity?year=${year}`),

  getTransactions: (params: { q?: string; sort?: string; page?: number; pageSize?: number } = {}) => {
    const search = new URLSearchParams();
    if (params.q) search.set("q", params.q);
    search.set("sort", params.sort ?? "date");
    search.set("page", String(params.page ?? 0));
    search.set("pageSize", String(params.pageSize ?? 10));
    return api.getList<Transaction>(`/api/partner/transactions?${search.toString()}`);
  },
};
