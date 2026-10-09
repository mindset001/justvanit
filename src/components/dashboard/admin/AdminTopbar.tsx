import { Bell, Headphones, LayoutGrid, Menu, Truck } from "lucide-react";

export function AdminTopbar({
  section = "Overview",
  onMenuClick,
}: {
  section?: string;
  onMenuClick?: () => void;
}) {
  const iconButton =
    "flex size-10 items-center justify-center rounded-xl bg-white text-zinc-600 shadow-sm ring-1 ring-zinc-100 hover:bg-zinc-50";

  return (
    <header className="flex items-center justify-between gap-3 border-b border-zinc-100 bg-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Open menu"
          onClick={onMenuClick}
          className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 hover:bg-zinc-50 lg:hidden"
        >
          <Menu className="size-4.5" />
        </button>

        <div className="flex min-w-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-400">
          <LayoutGrid className="size-3.5 shrink-0" />
          <span className="hidden sm:inline">Mainmenu</span>
          <span className="hidden text-zinc-300 sm:inline">/</span>
          <span className="truncate text-zinc-900">{section}</span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button type="button" aria-label="Help and support" className={iconButton}>
          <Headphones className="size-4.5" />
        </button>
        <button type="button" aria-label="Notifications" className={iconButton}>
          <Bell className="size-4.5" />
        </button>
        <button type="button" aria-label="Orders" className={`relative ${iconButton}`}>
          <Truck className="size-4.5" />
          <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
            3+
          </span>
        </button>
      </div>
    </header>
  );
}
