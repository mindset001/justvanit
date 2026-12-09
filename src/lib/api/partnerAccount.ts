import { api } from "./client";

// ============================================================================================
// UNVERIFIED — every field name below is inferred, not confirmed against the live API.
//
// All 7 endpoints here are typed as a bare `object` in the live OpenAPI spec (no real DTOs),
// and every one requires a valid partner bearer token even to see a validation error (confirmed:
// they check auth before the request body, so there's no way to glean real field names without
// one — unlike /api/partners/register, which is anonymous and let an empty-body probe reveal
// PartnerOperationalBounds/CompanyHouseRegistrationNumber directly).
//
// The casing below follows the one pattern confirmed across every properly-typed JSON endpoint
// in this API (auth, quote, accept-quote): plain camelCase, no exception found. Field names
// otherwise follow the existing partner dashboard UI's own data shapes, and reuse
// "baseHourlyRate"/"mileageRate" exactly as confirmed live on /api/partners/register.
//
// Every call here is wrapped by its caller in a try/catch that falls back to the existing local
// (optimistic) UI behaviour, so a wrong guess fails silently rather than breaking the page. Once
// a real partner token is available, verify each shape against the live response/validation
// errors and update this file — remove this notice once confirmed.
// ============================================================================================

export type PartnerProfile = {
  companyName: string;
  email: string;
  phoneNumber: string;
  companyHouseRegistrationNumber: string | null;
  companyAddress: string | null;
  createdAt: string;
};

export type UpdateCompanyProfilePayload = {
  companyName: string;
  companyHouseRegistrationNumber: string;
  phoneNumber: string;
};

export type UpdateOperationalInfoPayload = {
  movingServices: string[];
  fleetSize: number;
  vehicles: string[];
  operationalBound: string[];
};

export type BankAccount = {
  accountName: string;
  bankName: string;
  sortCode: string;
  accountNumber: string;
};

export type DayAvailability = {
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  isAvailable: boolean;
  timeSlots: { start: string; end: string }[];
};

export type UpdateAvailabilityPayload = {
  availability: DayAvailability[];
};

export type UpdateRevenueStructurePayload = {
  baseHourlyRate: number;
  mileageRate: number;
};

export type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export const partnerAccountApi = {
  getProfile: () => api.get<PartnerProfile>("/api/partner/account/profile"),

  updateCompanyProfile: (payload: UpdateCompanyProfilePayload) =>
    api.put<void>("/api/partner/account/company-profile", payload),

  updateOperationalInfo: (payload: UpdateOperationalInfoPayload) =>
    api.put<void>("/api/partner/account/operational-info", payload),

  getBankAccount: () => api.get<BankAccount>("/api/partner/account/bank-account"),

  addBankAccount: (payload: BankAccount) => api.post<void>("/api/partner/account/bank-account", payload),

  updateBankAccount: (payload: BankAccount) => api.put<void>("/api/partner/account/bank-account", payload),

  updateAvailability: (payload: UpdateAvailabilityPayload) =>
    api.put<void>("/api/partner/account/availability", payload),

  updateRevenueStructure: (payload: UpdateRevenueStructurePayload) =>
    api.put<void>("/api/partner/account/revenue-structure", payload),

  changePassword: (payload: ChangePasswordPayload) =>
    api.put<void>("/api/partner/account/change-password", payload),
};
