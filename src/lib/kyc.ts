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

// No backend endpoint exists yet; stays zeroed until one does.
export const KYC_SUMMARY = {
  total: { count: 0, previous: 0, change: "" },
  pending: { count: 0, resubmitted: 0, change: "" },
  approved: { count: 0, previous: 0, change: "" },
  rejected: { count: 0, flagged: 0 },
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

// No backend endpoint exists yet; stays empty until one does.
export const KYC_PARTNERS: KycPartner[] = [];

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
