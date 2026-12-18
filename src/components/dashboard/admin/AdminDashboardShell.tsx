"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import { homePathFor, isAdmin, isAuthDisabled } from "@/lib/auth/roles";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";

export function AdminDashboardShell({
  active,
  section = active,
  children,
}: {
  active: string;
  // Breadcrumb label, when it differs from the highlighted sidebar item.
  section?: string;
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const wasSignedIn = useRef(false);
  const allowed = isAuthDisabled() || (!!user && isAdmin(user.roles));

  useEffect(() => {
    if (user) wasSignedIn.current = true;
  }, [user]);

  useEffect(() => {
    if (isAuthDisabled() || loading || allowed) return;
    if (user) {
      // Signed in, but not as an admin: send them to their own dashboard.
      router.replace(homePathFor(user.roles));
      return;
    }
    // Signing out from inside the dashboard goes home; a direct, never-signed-in visit remembers the page.
    router.replace(wasSignedIn.current ? "/" : `/login?next=${encodeURIComponent(pathname)}`);
  }, [loading, allowed, user, router, pathname]);

  if (!isAuthDisabled() && (loading || !allowed)) return <div className="min-h-screen bg-zinc-50" />;

  return (
    <div className="flex h-screen bg-zinc-50">
      <AdminSidebar active={active} open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <AdminTopbar section={section} onMenuClick={() => setMenuOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
