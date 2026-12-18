import type { KycPartner } from "./kyc";

export type PartnerAccountStatus = "active" | "suspended";

export type ManagedPartner = {
  profile: KycPartner;
  totalEarnings: number;
  accountStatus: PartnerAccountStatus;
};

export const PARTNER_TAB_KEYS = ["details", "orders", "payments", "complaints"] as const;
export type PartnerTab = (typeof PARTNER_TAB_KEYS)[number];

// No backend endpoint exists yet; stays zeroed/empty until one does.
export const PARTNERS_SUMMARY = {
  total: { count: 0, previous: 0, change: "" },
  active: { count: 0, resubmitted: 0, change: "" },
  earnings: { amount: 0, higherBy: 0, change: "" },
  suspended: { count: 0 },
};

export const MANAGED_PARTNERS: ManagedPartner[] = [];

export function getManagedPartner(id: string) {
  return MANAGED_PARTNERS.find((p) => p.profile.id === id);
}

export const formatMoney = (n: number) =>
  `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
