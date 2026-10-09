"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { usePartnerProfile } from "@/lib/auth/usePartnerProfile";
import {
  Bell,
  FileText,
  Headphones,
  LayoutGrid,
  LogOut,
  PackageSearch,
  Settings,
  User,
  Users,
  UsersRound,
} from "lucide-react";

type MenuItem = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  // Items without an href are pages that haven't been built yet.
  href?: string;
};

const MAIN_MENU: MenuItem[] = [
  { label: "Overview", href: "/admin/dashboard", icon: LayoutGrid },
  { label: "KYC", href: "/admin/dashboard/kyc", icon: User },
  { label: "Partners Management", href: "/admin/dashboard/partners", icon: Users },
  { label: "Customer Management", href: "/admin/dashboard/customers", icon: UsersRound },
  { label: "Order Management", href: "/admin/dashboard/orders", icon: PackageSearch },
];

const SETTINGS_MENU: MenuItem[] = [
  { label: "Report", href: "/admin/dashboard/report", icon: FileText },
  { label: "Team Management", href: "/admin/dashboard/team", icon: Users },
  { label: "Role Management", href: "/admin/dashboard/roles", icon: User },
  { label: "Settings", href: "/admin/dashboard/settings", icon: Settings },
  { label: "Help & Support Centre", href: "/admin/dashboard/support", icon: Headphones },
  { label: "Notifications", href: "/admin/dashboard/notifications", icon: Bell },
];

function MenuSection({
  title,
  items,
  active,
  onClose,
}: {
  title: string;
  items: MenuItem[];
  active: string;
  onClose?: () => void;
}) {
  return (
    <div>
      <p className="px-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-400">{title}</p>
      <div className="mt-2 flex flex-col gap-1">
        {items.map(({ label, href, icon: Icon }) => {
          const base = "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium";
          if (!href) {
            return (
              <span key={label} aria-disabled="true" title="Coming soon" className={`${base} cursor-not-allowed text-zinc-400`}>
                <Icon className="size-4.5" />
                {label}
              </span>
            );
          }
          return (
            <Link
              key={label}
              href={href}
              onClick={onClose}
              className={`${base} transition-colors ${
                label === active
                  ? "border border-indigo-100 bg-indigo-50 text-indigo-600"
                  : "text-zinc-500 hover:bg-zinc-50"
              }`}
            >
              <Icon className="size-4.5" />
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function AdminSidebar({
  active = "Overview",
  open = false,
  onClose,
}: {
  active?: string;
  open?: boolean;
  onClose?: () => void;
}) {
  const { signOut } = useAuth();
  const profile = usePartnerProfile();

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-black/40 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-full w-64 shrink-0 flex-col border-r border-zinc-100 bg-white transition-transform lg:static lg:z-auto lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-6 py-6">
          <Link href="/" className="text-xl font-extrabold tracking-tight text-zinc-900">
            JUST<span className="text-brand-600">VANIT.</span>
          </Link>
        </div>

        <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-4">
          <MenuSection title="Mainmenu" items={MAIN_MENU} active={active} onClose={onClose} />
          <MenuSection title="Settings" items={SETTINGS_MENU} active={active} onClose={onClose} />
        </nav>

        <div className="flex items-center gap-3 border-t border-zinc-100 p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-sm font-bold text-white">
            {profile.initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-zinc-900">{profile.name}</p>
            <p className="truncate text-xs text-zinc-400">{profile.email}</p>
          </div>
          <button
            type="button"
            aria-label="Log out"
            onClick={signOut}
            className="flex size-8 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </aside>
    </>
  );
}
