import { api } from "./client";

// ============================================================================================
// UNVERIFIED — every field name below is inferred, not confirmed against the live API.
//
// All 4 endpoints here are typed as a bare `object` in the live OpenAPI spec (no real DTOs), and
// every one requires a valid partner bearer token even to see a validation error, so there's no
// way to glean real field names without one (same situation as src/lib/api/partnerAccount.ts -
// read that file's header for the full explanation).
//
// Casing follows the one confirmed convention across this API: plain camelCase. Field names
// otherwise follow the existing Reviews UI's own data shapes (ReviewsPage.tsx's Overall Ratings
// card, Performance Metrics bars, Top Highlights tags, Growth Tip card, and the dummy `Review`
// type this replaces).
//
// "summary" is assumed to carry both the aggregate overview (rating/ranking/count) AND the list
// of individual customer reviews, since none of the other 3 endpoints is list-shaped - this is
// the least-confident guess of the four and the most likely to need correcting.
//
// Per explicit user instruction, callers do NOT fall back to static/dummy data on failure -
// unlike partnerAccount.ts, a wrong guess here surfaces as a real error, not a silent fallback.
// Verify each shape against the live response once a real partner token is available, and
// remove this notice once confirmed.
// ============================================================================================

export type ReviewItem = {
  customerName: string;
  customerPhotoUrl: string;
  rating: number;
  text: string;
};

export type ReviewsSummary = {
  overallRating: number;
  ranking: number | null;
  totalReviews: number;
  reviews: ReviewItem[];
};

export type ReviewMetric = {
  label: string;
  score: number;
};

export const partnerReviewsApi = {
  getSummary: () => api.get<ReviewsSummary>("/api/partner/reviews/summary"),

  getMetrics: () => api.getList<ReviewMetric>("/api/partner/reviews/metrics"),

  getTags: () => api.getList<string>("/api/partner/reviews/tags"),

  getGrowthTips: () => api.getList<string>("/api/partner/reviews/growth-tips"),
};
