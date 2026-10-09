export type KycStatus = "pending" | "resubmitted" | "declined" | "approved";
export type DayState = "primary" | "selected" | "off";

export type KycPartner = {
  id: string;
  businessName: string;
  email: string;
  phone: string;
  houseRegNo: string;
  flagged: boolean;
  status: KycStatus;
  registeredAt: string; // YYYY-MM-DD
  address: string;
  services: string[];
  operationalBound: string[];
  fleetSize: number;
  vehicles: string[];
  availability: Record<string, DayState>;
  timeSlots: string[];
  baseHourlyRate: number;
  mileageRate: number;
};

export const KYC_STATUS_LABEL: Record<KycStatus, string> = {
  pending: "Pending Review",
  resubmitted: "Resubmitted",
  declined: "Declined",
  approved: "Approved",
};

// Aggregate figures for the whole partner base. The table below only holds a sample of partners.
export const KYC_SUMMARY = {
  total: { count: 300, previous: 250, change: "12.5%" },
  pending: { count: 45, resubmitted: 5, change: "12.5%" },
  approved: { count: 243, previous: 180, change: "12.5%" },
  rejected: { count: 12, flagged: 5 },
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const week = (open: string[]): Record<string, DayState> =>
  Object.fromEntries(
    DAYS.map((day) => [day, day === open[0] ? "primary" : open.includes(day) ? "selected" : "off"])
  );

const WEEKDAYS = week(["Monday", "Tuesday", "Wednesday", "Friday", "Saturday"]);

export const createKycPartner = (
  id: string,
  businessName: string,
  status: KycStatus,
  registeredAt: string,
  overrides: Partial<KycPartner> = {}
): KycPartner => ({
  id,
  businessName,
  email: `${businessName.split(" ")[0].toLowerCase()}@gmail.com`,
  phone: "+234 903 872 4827",
  houseRegNo: "8216ufhur71256fuhe",
  flagged: false,
  status,
  registeredAt,
  address: "12 Canal Street, Manchester, M1 3HE",
  services: ["Residential & Apartment Moving", "Commercial & Office Moving"],
  operationalBound: ["Manchester", "Spur"],
  fleetSize: 5,
  vehicles: ["Ford Van", "3-Wheeler"],
  availability: WEEKDAYS,
  timeSlots: ["8:00 am - 12 Noon", "4:00 pm - 11 pm"],
  baseHourlyRate: 25,
  mileageRate: 50,
  ...overrides,
});

export const KYC_PARTNERS: KycPartner[] = [
  createKycPartner("JVI09372", "Delly Moving Ltd", "pending", "2026-07-22", { email: "item8@gmail.com" }),
  createKycPartner("JVI-7KD28202", "Delly Moving Ltd", "pending", "2026-07-23", {
    email: "dellymovingltd@outlook.com",
    phone: "+441 5985 55446",
    houseRegNo: "JHandwd99w9wd4d",
    flagged: true,
  }),
  createKycPartner("JVI09374", "Northway Removals", "declined", "2026-07-21", { flagged: false }),
  createKycPartner("JVI09375", "Swift Haul Co", "resubmitted", "2026-07-20", {
    services: ["Piano & Speciality Moving"],
    operationalBound: ["London", "Kent"],
    vehicles: ["Luton Van"],
  }),
  createKycPartner("JVI09376", "BlueLine Movers", "pending", "2026-07-19"),
  createKycPartner("JVI09377", "Harbour & Sons", "pending", "2026-07-18", {
    availability: week(["Monday", "Tuesday", "Thursday", "Friday"]),
  }),
  createKycPartner("JVI09378", "Kestrel Logistics", "pending", "2026-07-17"),
  createKycPartner("JVI09379", "Oakwood Relocations", "approved", "2026-07-15"),
  createKycPartner("JVI09380", "Pennine Vans", "approved", "2026-07-14"),
  createKycPartner("JVI09381", "Rapid Rooms Ltd", "resubmitted", "2026-07-13", { flagged: true }),
  createKycPartner("JVI09382", "Summit Moves", "pending", "2026-07-12"),
  createKycPartner("JVI09383", "Tidy Transit", "declined", "2026-07-11", { flagged: true }),
  createKycPartner("JVI09384", "Urban Lift", "approved", "2026-07-10"),
  createKycPartner("JVI09385", "Vantage Removals", "pending", "2026-07-09"),
  createKycPartner("JVI09386", "Westgate Movers", "approved", "2026-07-08"),
  createKycPartner("JVI09387", "Yorkshire Carriers", "pending", "2026-07-07"),
];

export function getKycPartner(id: string) {
  return KYC_PARTNERS.find((p) => p.id === id);
}

export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

// Dates are plain YYYY-MM-DD strings, formatted by hand so they never shift with the viewer's timezone.
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const ordinal = (n: number) => {
  if (n % 100 >= 11 && n % 100 <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
};

export function formatShortDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y.slice(2)}`;
}

export function formatLongDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${ordinal(d)} ${MONTHS[m - 1]}, ${y}`;
}
