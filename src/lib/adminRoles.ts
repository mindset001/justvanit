export type RoleStatus = "active" | "deactivated";

export type PermissionGroup = {
  id: string;
  title: string;
  description: string;
  permissions: { id: string; label: string }[];
};

export type AdminRole = {
  id: string;
  name: string;
  description: string;
  users: number;
  permissions: string[]; // permission ids, e.g. "notifications.view"
  status: RoleStatus;
};

const group = (id: string, title: string, description: string, actions: [string, string][]): PermissionGroup => ({
  id,
  title,
  description,
  permissions: actions.map(([action, label]) => ({ id: `${id}.${action}`, label })),
});

export const PERMISSION_GROUPS: PermissionGroup[] = [
  group("notifications", "Notifications", "Permission settings for notification", [
    ["view", "View"],
    ["send", "Send Notification"],
  ]),
  group("roles", "Role Management", "Permission settings for role management", [
    ["create", "Create role"],
    ["disable", "Disable role"],
    ["edit", "Edit/ Modify role"],
  ]),
  group("verification", "User Verification", "Permission settings for partner KYC verification", [
    ["view", "View applications"],
    ["approve", "Approve"],
    ["reject", "Reject"],
  ]),
  group("partners", "Partner Management", "Permission settings for moving partners", [
    ["view", "View"],
    ["toggle", "Activate / Deactivate"],
  ]),
  group("customers", "Customer Management", "Permission settings for customers", [["view", "View"]]),
  group("orders", "Order Management", "Permission settings for job orders", [["view", "View"]]),
  group("team", "Team Management", "Permission settings for team members", [
    ["view", "View"],
    ["add", "Add member"],
    ["edit", "Edit member"],
    ["toggle", "Activate / Deactivate"],
  ]),
  group("reports", "Report", "Permission settings for reports", [
    ["view", "View"],
    ["export", "Export"],
  ]),
];

export const ALL_PERMISSION_IDS = PERMISSION_GROUPS.flatMap((g) => g.permissions.map((p) => p.id));

export const roleTitle = (role: AdminRole) => `${role.name} Role`;

export const ROLES: AdminRole[] = [
  {
    id: "super-admin",
    name: "Super Admin",
    description: "Overseeing platform administrators, content moderators, and system operators.",
    users: 3,
    permissions: ALL_PERMISSION_IDS,
    status: "active",
  },
  {
    id: "customer-support",
    name: "Customer Support",
    description: "Providing technical assistance, resolving complaints, and ensuring customer satisfaction.",
    users: 3,
    permissions: [
      "notifications.view",
      "notifications.send",
      "verification.view",
      "partners.view",
      "customers.view",
      "orders.view",
      "team.view",
      "reports.view",
    ],
    status: "active",
  },
  {
    id: "admin",
    name: "Admin",
    description: "Managing platform engineers, security specialists, and database architects.",
    users: 3,
    permissions: [
      "notifications.view",
      "notifications.send",
      "partners.view",
      "partners.toggle",
      "customers.view",
      "orders.view",
      "reports.view",
      "reports.export",
    ],
    status: "active",
  },
  {
    id: "hr",
    name: "HR",
    description: "Handling recruitment, onboarding and team member records.",
    users: 2,
    permissions: ["notifications.view", "team.view", "team.add", "team.edit", "team.toggle", "reports.view"],
    status: "active",
  },
  {
    id: "manager",
    name: "Manager",
    description: "Supervising daily operations, partner verification and reporting.",
    users: 4,
    permissions: [
      "verification.view",
      "verification.approve",
      "verification.reject",
      "partners.view",
      "orders.view",
      "reports.view",
      "reports.export",
    ],
    status: "active",
  },
  {
    id: "finance",
    name: "Finance",
    description: "Reviewing earnings, payouts and financial reports.",
    users: 2,
    permissions: ["notifications.view", "orders.view", "reports.view", "reports.export"],
    status: "active",
  },
];

export function getRole(id: string) {
  return ROLES.find((r) => r.id === id);
}
