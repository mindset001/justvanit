// The API returns roles as a single string (e.g. "partner"), so match on substrings.
export const isAdmin = (roles: string) => roles.toLowerCase().includes("admin");
export const isPartner = (roles: string) => roles.toLowerCase().includes("partner");

export function homePathFor(roles: string) {
  if (isAdmin(roles)) return "/admin/dashboard";
  if (isPartner(roles)) return "/partner/dashboard";
  return "/";
}
