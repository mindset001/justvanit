import { api } from "./client";

export type Bank = {
  bankCode: string;
  bankName: string;
};

export type BankListResponse = {
  banks: Bank[];
};

export type MovingLookups = {
  vehicleTypes: string[];
  services: string[];
  cities: string[];
};

// Confirmed live against the real API (2026-11-09). support/contact-info (same "PublicReference"
// tag) could not be reached at all at that time (connection failure, not a JSON error) and isn't
// wired here yet.
export const publicReferenceApi = {
  getBankList: () => api.get<BankListResponse>("/api/partner/account/bank-list"),

  getMovingLookups: () => api.get<MovingLookups>("/api/partner/account/moving-lookups"),
};
