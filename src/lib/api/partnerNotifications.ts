import { api } from "./client";

// ============================================================================================
// UNVERIFIED — every field name below is inferred, not confirmed against the live API.
//
// Both endpoints here are typed as a bare `object` (or bare array) in the live OpenAPI spec (no
// real DTOs), and both require a valid partner bearer token even to see a validation error, so
// there's no way to glean real field names without one (same situation as
// src/lib/api/partnerAccount.ts - read that file's header for the full explanation).
//
// The dummy NotificationItem shape this replaces (src/lib/notifications.ts) was emoji/body-array
// based and clearly hand-authored demo copy, not a plausible API response shape - this file
// guesses a conventional REST notification shape instead (id/title/message/createdAt/isRead),
// following the one confirmed casing convention across this API: plain camelCase.
//
// Per explicit user instruction, callers do NOT fall back to static/dummy data on failure -
// unlike partnerAccount.ts, a wrong guess here surfaces as a real error, not a silent fallback.
// Verify each shape against the live response once a real partner token is available, and
// remove this notice once confirmed.
// ============================================================================================

export type PartnerNotification = {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
};

export const partnerNotificationsApi = {
  getAll: () => api.getList<PartnerNotification>("/api/partner/notifications"),

  markRead: (notificationIds: string[]) =>
    api.put<void>("/api/partner/notifications/read", { notificationIds }),
};
