// Temporary, local-only escape hatch so dashboard UI can be clicked through without a real
// login while the backend's auth is being worked around. Off unless explicitly set.
export const isAuthDisabled = () => process.env.NEXT_PUBLIC_DISABLE_AUTH === "1";

// The API returns roles as a single string (e.g. "partner"), so match on substrings.
export const isAdmin = (roles: string) => roles.toLowerCase().includes("admin");
export const isPartner = (roles: string) => roles.toLowerCase().includes("partner");
export const isCustomer = (roles: string) => roles.toLowerCase().includes("user");

// Some accounts (a known backend gap, not a frontend bug - the Partner role hasn't been
// assigned to them yet) come back with no role at all, e.g. roles === "[]". Until the backend
// assigns them a real role, treat "no role" as partner rather than stranding them on /tracking.
const hasNoRole = (roles: string) => !isAdmin(roles) && !isPartner(roles) && !isCustomer(roles);

export const canAccessPartnerDashboard = (roles: string) => isPartner(roles) || hasNoRole(roles);

export function homePathFor(roles: string) {
  if (isAdmin(roles)) return "/admin/dashboard";
  if (isPartner(roles) || hasNoRole(roles)) return "/partner/dashboard";
  // Customers have no dedicated account dashboard yet; the tracking page (enter a tracking
  // number to follow a move) is the closest thing to one today.
  return "/tracking";
}
