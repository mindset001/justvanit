import { api } from "./client";

// ============================================================================================
// CONFIRMED 2026-12-22 against the live API with a real partner token (partner@test.com).
// These are dedicated dashboard-overview endpoints, distinct from /api/partner/earnings/*,
// /api/partner/reviews/*, /api/partner/jobs and /api/partner/requests - simpler and purpose-built
// for the Overview page, so prefer these here instead of compositing from those other endpoints.
//
// Real responses (test account has zero history, so every count/array came back empty/zero -
// item-level shapes inside activityFeed/requests are still a guess, unchanged by this):
//   summary:          { totalEarnings, completedJobs, activeJobs, averageRating }
//   earnings-activity: { year, monthlyData: [{ month, monthName, earnings, jobsCompleted }], totalEarnings, totalJobs }
//   recent-activity-feed: { activityFeed: [] }   - "take" query param, default 20, max 100
//   recent-requests:  { requests: [] }            - "take" query param, default 10, max 100
// ============================================================================================

export type OverviewSummary = {
  totalEarnings: number;
  completedJobs: number;
  activeJobs: number;
  averageRating: number;
};

export type OverviewMonthlyEarning = {
  month: number;
  monthName: string;
  earnings: number;
  jobsCompleted: number;
};

export type OverviewEarningsActivity = {
  year: number;
  monthlyData: OverviewMonthlyEarning[];
  totalEarnings: number;
  totalJobs: number;
};

// Item shape unconfirmed - always empty for the test account used to verify this.
export type OverviewActivityItem = {
  id?: string;
  title?: string;
  description?: string;
  timestamp?: string;
};

// Item shape unconfirmed - always empty for the test account used to verify this.
export type OverviewRecentRequest = {
  id?: string;
  trackingId?: string;
  from?: string;
  to?: string;
  date?: string;
  estimatedPrice?: number;
};

export const partnerOverviewApi = {
  getSummary: () => api.get<OverviewSummary>("/api/partner/overview/summary"),

  getEarningsActivity: (year: number) =>
    api.get<OverviewEarningsActivity>(`/api/partner/overview/earnings-activity?year=${year}`),

  getRecentActivity: (take = 20) =>
    api
      .get<{ activityFeed: OverviewActivityItem[] }>(`/api/partner/overview/recent-activity-feed?take=${take}`)
      .then((res) => res?.activityFeed ?? []),

  getRecentRequests: (take = 10) =>
    api
      .get<{ requests: OverviewRecentRequest[] }>(`/api/partner/overview/recent-requests?take=${take}`)
      .then((res) => res?.requests ?? []),
};
