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

// No backend endpoint exists yet; stays empty until one does.
export const TEAM_MEMBERS: TeamMember[] = [];

export const TEAM_ACTIVITY: TeamActivity[] = [];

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
