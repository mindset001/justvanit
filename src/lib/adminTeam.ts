export type TeamStatus = "active" | "inactive" | "deactivated";

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  activities: number;
  status: TeamStatus;
  joinedAt: string; // YYYY-MM-DD
  permissionCount: number;
};

export type TeamActivity = {
  type: string;
  details: string;
  amount: string;
  status: "Successful" | "Completed" | "Pending";
  date: string;
};

export const TEAM_STATUS_LABEL: Record<TeamStatus, string> = {
  active: "Active",
  inactive: "Inactive",
  deactivated: "Deactivated",
};

export const ALL_PERMISSIONS = [
  "User Verification",
  "User Management",
  "Partner Management",
  "Roles & Permission",
  "Account Information",
  "Report",
];

// Roles and their permissions are read-only here; the Role Management page owns them.
export const TEAM_ROLES: { name: string; permissions: string[] }[] = [
  { name: "Super Administrator", permissions: ALL_PERMISSIONS },
  { name: "Customer Support", permissions: ["User Management", "Account Information"] },
  { name: "HR", permissions: ["User Management", "Roles & Permission"] },
  { name: "Manager", permissions: ["User Verification", "Partner Management", "Report"] },
  { name: "Admin", permissions: ["User Verification", "User Management", "Partner Management", "Report"] },
];

export const DEFAULT_ROLE = TEAM_ROLES[0].name;

const member = (
  id: string,
  name: string,
  role: string,
  activities: number,
  status: TeamStatus,
  joinedAt: string,
  overrides: Partial<TeamMember> = {}
): TeamMember => ({
  id,
  name,
  email: `${name}@gmail.com`.replace(/\s+/g, "").toLowerCase(),
  phone: "+234 903 872 4827",
  role,
  activities,
  status,
  joinedAt,
  permissionCount: role === "Super Administrator" ? 34 : 12,
  ...overrides,
});

export const TEAM_MEMBERS: TeamMember[] = [
  member("Unl0832b22", "Brim Khalid", "Super Administrator", 245, "active", "2026-06-14", { phone: "+234 904 873 2937" }),
  member("Unl0832b23", "Amara Okafor", "Customer Support", 2134, "active", "2026-06-12"),
  member("Unl0832b24", "Daniel Reid", "HR", 45, "inactive", "2026-06-10"),
  member("Unl0832b25", "Chloe Bennett", "Manager", 51, "inactive", "2026-06-08"),
  member("Unl0832b26", "Yusuf Bello", "Admin", 3, "deactivated", "2026-06-05"),
  member("Unl0832b27", "Ife Adeyemi", "Customer Support", 812, "active", "2026-06-03"),
  member("Unl0832b28", "Grace Turner", "Manager", 390, "active", "2026-06-01"),
  member("Unl0832b29", "Noah Patel", "Admin", 128, "active", "2026-05-28"),
  member("Unl0832b30", "Zara Ahmed", "HR", 77, "active", "2026-05-25"),
  member("Unl0832b31", "Tomi Alade", "Customer Support", 19, "deactivated", "2026-05-20"),
];

// Until activity comes from the API, every team member shows the same log.
export const TEAM_ACTIVITY: TeamActivity[] = [
  { type: "Authorized Withdrawal", details: "Trans-21722", amount: "5", status: "Successful", date: "22/01/26" },
  { type: "Support Ticket", details: "Tck-27u", amount: "Nil", status: "Completed", date: "22/01/26" },
  { type: "Support Ticket", details: "Tck-27u", amount: "Nil", status: "Pending", date: "22/01/26" },
  { type: "Authorized Withdrawal", details: "Trx983-81..", amount: "Nil", status: "Pending", date: "22/01/26" },
  { type: "Sent Notification", details: "Notification", amount: "Nil", status: "Completed", date: "22/01/26" },
];

export function getTeamMember(id: string) {
  return TEAM_MEMBERS.find((m) => m.id === id);
}

export const permissionsFor = (role: string) => TEAM_ROLES.find((r) => r.name === role)?.permissions ?? [];

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const CSV_TEMPLATE = "name,email,role\nJohn Doe,johndoe@gmail.com,Customer Support\n";

export type ParsedTeamCsv = { members: { name: string; email: string; role: string }[] } | { error: string };

export function parseTeamCsv(text: string): ParsedTeamCsv {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length === 0) return { error: "The file is empty." };

  const header = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const nameAt = header.indexOf("name");
  const emailAt = header.indexOf("email");
  const roleAt = header.indexOf("role");
  if (nameAt < 0 || emailAt < 0) return { error: "Expected name and email columns." };

  const members = lines
    .slice(1)
    .map((line) => line.split(",").map((cell) => cell.trim()))
    .filter((cells) => cells[nameAt] && isValidEmail(cells[emailAt] ?? ""))
    .map((cells) => ({ name: cells[nameAt], email: cells[emailAt], role: roleAt >= 0 ? cells[roleAt] : "" }));

  return members.length ? { members } : { error: "No valid team members found." };
}
