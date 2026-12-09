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

export type SupportContactInfo = {
  email: string;
  phone: string;
  hours: string;
  website: string;
};

// All three confirmed live as of 2026-12-09.
export const publicReferenceApi = {
  getBankList: () => api.get<BankListResponse>("/api/partner/account/bank-list"),

  getMovingLookups: () => api.get<MovingLookups>("/api/partner/account/moving-lookups"),

  getSupportContactInfo: () => api.get<SupportContactInfo>("/api/partner/support/contact-info"),
};
