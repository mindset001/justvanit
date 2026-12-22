// Temporary, local-only escape hatch so dashboard UI can be clicked through without a real
// login while the backend's auth is being worked around. Off unless explicitly set.
export const isAuthDisabled = () => process.env.NEXT_PUBLIC_DISABLE_AUTH === "1";

// The API returns roles as a single string (e.g. "partner"), so match on substrings.
export const isAdmin = (roles: string) => roles.toLowerCase().includes("admin");
export const isPartner = (roles: string) => roles.toLowerCase().includes("partner");
export const isCustomer = (roles: string) => roles.toLowerCase().includes("user");

export function homePathFor(roles: string) {
  if (isAdmin(roles)) return "/admin/dashboard";
  if (isPartner(roles)) return "/partner/dashboard";
  // Customers have no dedicated account dashboard yet; the tracking page (enter a tracking
  // number to follow a move) is the closest thing to one today.
  return "/tracking";
}
