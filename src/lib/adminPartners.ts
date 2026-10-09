import { createKycPartner, type KycPartner } from "./kyc";

export type PartnerAccountStatus = "active" | "suspended";

export type ManagedPartner = {
  profile: KycPartner;
  totalEarnings: number;
  accountStatus: PartnerAccountStatus;
};

export const PARTNER_TAB_KEYS = ["details", "orders", "payments", "complaints"] as const;
export type PartnerTab = (typeof PARTNER_TAB_KEYS)[number];

// Aggregate figures for the whole partner base. The table only holds a sample of partners.
export const PARTNERS_SUMMARY = {
  total: { count: 300, previous: 250, change: "12.5%" },
  active: { count: 45, resubmitted: 5, change: "12.5%" },
  earnings: { amount: 520000.25, higherBy: 2000, change: "12.5%" },
  suspended: { count: 12 },
};

const managed = (
  id: string,
  businessName: string,
  registeredAt: string,
  totalEarnings: number,
  accountStatus: PartnerAccountStatus = "active",
  overrides: Partial<KycPartner> = {}
): ManagedPartner => ({
  profile: createKycPartner(id, businessName, "approved", registeredAt, overrides),
  totalEarnings,
  accountStatus,
});

export const MANAGED_PARTNERS: ManagedPartner[] = [
  managed("JVI09372", "Delly Moving Ltd", "2026-07-22", 5220, "active", {
    email: "item8@gmail.com",
  }),
  managed("JVI-7KD28202", "Delly Moving Company", "2026-07-23", 9600, "active", {
    email: "dellymovingltd@outlook.com",
    phone: "+441 5985 55446",
    houseRegNo: "JHandwd99w9wd4d",
  }),
  managed("JVI09401", "Oakwood Relocations", "2026-07-21", 15400),
  managed("JVI09402", "Pennine Vans", "2026-07-20", 400, "suspended"),
  managed("JVI09403", "Urban Lift", "2026-07-19", 9600),
  managed("JVI09404", "Westgate Movers", "2026-07-18", 9600),
  managed("JVI09405", "Harbour & Sons", "2026-07-17", 7250),
  managed("JVI09406", "Kestrel Logistics", "2026-07-16", 3180, "suspended"),
  managed("JVI09407", "Summit Moves", "2026-07-15", 11890),
  managed("JVI09408", "Tidy Transit", "2026-07-14", 6425),
  managed("JVI09409", "Vantage Removals", "2026-07-13", 8010),
  managed("JVI09410", "Yorkshire Carriers", "2026-07-12", 4560),
];

export function getManagedPartner(id: string) {
  return MANAGED_PARTNERS.find((p) => p.profile.id === id);
}

export const formatMoney = (n: number) =>
  `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
