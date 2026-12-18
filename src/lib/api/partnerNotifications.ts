import { api } from "./client";

// ============================================================================================
// CONFIRMED 2026-12-17 against the live API with a real partner token (partner@test.com).
// The list endpoint returns a wrapper object ({ notifications, unreadCount, totalCount }), not a
// bare array as originally guessed - the array itself came back empty for this test account, so
// the per-item fields (id/title/message/createdAt/isRead) are still an unconfirmed guess.
// markRead's request body is still unconfirmed too (the live Swagger types it as a bare,
// schema-less object).
// ============================================================================================

export type PartnerNotification = {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
};

export type PartnerNotificationsResponse = {
  notifications: PartnerNotification[];
  unreadCount: number;
  totalCount: number;
};

export const partnerNotificationsApi = {
  getAll: () => api.get<PartnerNotificationsResponse>("/api/partner/notifications"),

  markRead: (notificationIds: string[]) =>
    api.put<void>("/api/partner/notifications/read", { notificationIds }),
};
