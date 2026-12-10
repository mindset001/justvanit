import { api } from "./client";

// ============================================================================================
// UNVERIFIED — these are the only real `Admin`-tagged endpoints on the live API (confirmed via
// swagger.json 2026-12-10); every other admin-dashboard section (Customers, KYC, Orders,
// Partners management, Team, Support, Notifications, Roles, Reports) has no backend endpoint
// at all and stays on static/dummy data until the backend adds one.
//
// The request DTOs (Add/UpdateEmailServiceProviderRequest, SetDefaultStateRequest,
// ChangeStatusRequest) are fully typed in the OpenAPI spec, so the payload shapes below are
// confirmed. The response is the generic `ResponseHandler` wrapper with an untyped `data`,
// so `EmailServiceProvider`'s fields are inferred from the request DTO plus the obvious
// list-level additions (id, isDefault, status) — verify against a real response and correct
// field names here once someone with an admin token has loaded the Email Providers tab.
//
// `EmailProvider` enum currently has exactly one known value (1); the label below is a guess.
// ============================================================================================

export type EmailProviderKind = number;

export const EMAIL_PROVIDER_LABELS: Record<number, string> = {
  1: "SendGrid",
};

export type EmailServiceProvider = {
  id: string;
  provider: EmailProviderKind;
  apiKey: string;
  authorizationHeaderKey: string;
  senderEmail: string;
  senderName: string;
  baseUrl: string;
  relativePath: string;
  isDefault?: boolean;
  status?: boolean;
};

export type EmailServiceProviderPayload = {
  provider: EmailProviderKind;
  apiKey: string;
  authorizationHeaderKey: string;
  senderEmail: string;
  senderName: string;
  baseUrl: string;
  relativePath: string;
};

export const adminApi = {
  listEmailProviders: (pageNumber = 1, pageSize = 50) =>
    api.getList<EmailServiceProvider>(
      `/api/admin/email-providers?PageNumber=${pageNumber}&PageSize=${pageSize}`
    ),

  getEmailProvider: (id: string) => api.get<EmailServiceProvider>(`/api/admin/email-providers/${id}`),

  getDefaultEmailProvider: () => api.get<EmailServiceProvider>("/api/admin/email-providers/default"),

  addEmailProvider: (payload: EmailServiceProviderPayload) =>
    api.post<EmailServiceProvider>("/api/admin/email-providers", payload),

  updateEmailProvider: (id: string, payload: EmailServiceProviderPayload) =>
    api.put<EmailServiceProvider>("/api/admin/email-providers", { ...payload, id }),

  deleteEmailProvider: (id: string) => api.delete<void>(`/api/admin/email-providers/${id}`),

  setDefaultEmailProvider: (id: string, useAsDefault: boolean) =>
    api.put<void>("/api/admin/email-providers/default", { id, useAsDefault }),

  setEmailProviderStatus: (id: string, status: boolean) =>
    api.put<void>("/api/admin/email-providers/status", { id, status }),
};
