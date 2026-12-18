"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import { canAccessPartnerDashboard, homePathFor, isAuthDisabled } from "@/lib/auth/roles";
import { PartnerSidebar } from "./PartnerSidebar";
import { PartnerTopbar } from "./PartnerTopbar";
import SupportButtonIcon from "../../../../public/images/Button Icon.png";

export function PartnerDashboardShell({
  active,
  children,
}: {
  active: string;
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const wasSignedIn = useRef(false);
  const allowed = isAuthDisabled() || (!!user && canAccessPartnerDashboard(user.roles));

  useEffect(() => {
    if (user) wasSignedIn.current = true;
  }, [user]);

  useEffect(() => {
    if (isAuthDisabled() || loading || allowed) return;
    if (user) {
      // Signed in, but not as a partner: send them to their own dashboard.
      router.replace(homePathFor(user.roles));
      return;
    }
    // Signing out from inside the dashboard goes home; a direct, never-signed-in visit remembers the page.
    router.replace(wasSignedIn.current ? "/" : `/login?next=${encodeURIComponent(pathname)}`);
  }, [loading, allowed, user, router, pathname]);

  if (!isAuthDisabled() && (loading || !allowed)) return <div className="min-h-screen bg-zinc-50" />;

  return (
    <div className="flex h-screen bg-zinc-50">
      <PartnerSidebar active={active} open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <PartnerTopbar section={active} onMenuClick={() => setMenuOpen(true)} />
        {/* Bottom padding reserves clearance for the fixed support button below, which grows
            from size-14 to size-20 at sm: and would otherwise sit on top of trailing card
            content on any viewport short enough for a card to reach the bottom. */}
        <main className="flex-1 overflow-y-auto p-4 pb-28 sm:p-6 sm:pb-28 lg:p-8 lg:pb-28">{children}</main>
      </div>

      <button
        type="button"
        aria-label="Contact support"
        className="fixed bottom-4 right-4 size-14 transition-transform hover:scale-105 sm:bottom-6 sm:right-6 sm:size-20"
      >
        <Image src={SupportButtonIcon} alt="" className="size-full" />
      </button>
    </div>
  );
}
