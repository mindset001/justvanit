import { api } from "./client";

// ============================================================================================
// CONFIRMED 2026-12-17 against the live API with a real partner token (partner@test.com).
//
// Real reviews/summary response: { averageRating, totalReviews } - no ranking field, and no list
// of individual reviews. This was the "least confident guess" flagged earlier, and it was wrong
// in exactly that way: none of these 4 endpoints returns per-review data (customer name, text,
// individual rating) - only aggregates. The "Customer Reviews" list UI that used to read
// summary.reviews has been removed since there is nothing to back it.
//
// Real reviews/metrics response is a single object ({ totalJobs, ratedJobs, completionRate,
// averageCompletionTime }), not a list of { label, score } bars as originally guessed.
//
// Real reviews/tags items are { tag, count } objects, not bare strings.
// Real reviews/growth-tips items are { tip, category } objects, not bare strings.
// All 4 container shapes are confirmed; tags/growth-tips even came back with real non-zero
// sample content for this test account, not just zeros.
// ============================================================================================

export type ReviewsSummary = {
  averageRating: number;
  totalReviews: number;
};

export type ReviewMetrics = {
  totalJobs: number;
  ratedJobs: number;
  completionRate: number;
  averageCompletionTime: number;
};

export type ReviewTag = {
  tag: string;
  count: number;
};

export type GrowthTip = {
  tip: string;
  category: string;
};

export const partnerReviewsApi = {
  getSummary: () => api.get<ReviewsSummary>("/api/partner/reviews/summary"),

  getMetrics: () => api.get<ReviewMetrics>("/api/partner/reviews/metrics"),

  getTags: () => api.getList<ReviewTag>("/api/partner/reviews/tags"),

  getGrowthTips: () => api.getList<GrowthTip>("/api/partner/reviews/growth-tips"),
};
