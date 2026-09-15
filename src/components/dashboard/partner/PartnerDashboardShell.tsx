import Image from "next/image";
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
  return (
    <div className="flex h-screen bg-zinc-50">
      <PartnerSidebar active={active} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <PartnerTopbar section={active} />
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>

      <button
        type="button"
        aria-label="Contact support"
        className="fixed bottom-6 right-6 size-20 transition-transform hover:scale-105"
      >
        <Image src={SupportButtonIcon} alt="" className="size-full" />
      </button>
    </div>
  );
}
