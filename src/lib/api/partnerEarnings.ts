import { api } from "./client";

// ============================================================================================
// CONFIRMED 2026-12-17 against the live API with a real partner token (partner@test.com).
// Container shapes below are taken verbatim from real responses. The test account has zero
// completed jobs/transactions, so summary/activity numbers all came back as 0 and the
// transactions list came back empty - the shape of a populated Transaction item is still a
// guess (unchanged from before), but everything else here is confirmed, not inferred.
//
// Real earnings/summary response: { totalEarnings, totalActualCharges, completedJobs,
// averageJobValue } - no "change vs last week" percentage field exists on this endpoint, so that
// UI concept (previously shown on every stat card) has been dropped.
//
// Real earnings/activity response is PER MONTH, not a year's worth of points in one call - the
// live Swagger confirms both `year` and `month` are accepted query params ("Retrieves detailed
// earnings activity for a specific year and month"), and probing with month=1/6/12 confirmed the
// response's own `month` field echoes back whatever was requested. So building a 12-point yearly
// chart means calling this endpoint 12 times (one per month) and collecting `monthlyEarnings`.
// The per-job breakdown in `jobs` came back empty for this account - that item shape is unknown.
// ============================================================================================

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export type EarningsSummary = {
  totalEarnings: number;
  totalActualCharges: number;
  completedJobs: number;
  averageJobValue: number;
};

export type MonthlyEarningActivity = {
  year: number;
  month: number;
  monthlyEarnings: number;
  jobsCompleted: number;
  jobs: unknown[]; // shape unconfirmed - always empty for the test account used to verify this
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

  getActivity: async (year: number): Promise<EarningActivityPoint[]> => {
    const months = await Promise.all(
      Array.from({ length: 12 }, (_, i) => i + 1).map((month) =>
        api.get<MonthlyEarningActivity>(`/api/partner/earnings/activity?year=${year}&month=${month}`)
      )
    );
    return months.map((m, i) => ({
      date: `${MONTH_LABELS[i]} ${year}`,
      value: m?.monthlyEarnings ?? 0,
    }));
  },

  getTransactions: (params: { q?: string; sort?: string; page?: number; pageSize?: number } = {}) => {
    const search = new URLSearchParams();
    if (params.q) search.set("q", params.q);
    search.set("sort", params.sort ?? "date");
    search.set("page", String(params.page ?? 0));
    search.set("pageSize", String(params.pageSize ?? 10));
    return api.getList<Transaction>(`/api/partner/transactions?${search.toString()}`);
  },
};
