"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { FORMAT_LABEL, type ExportFormat } from "@/lib/reportExport";

const FORMATS: ExportFormat[] = ["pdf", "csv", "xlsx"];

export function DownloadMenu({
  onSelect,
  label = "Download",
  className = "",
  children,
}: {
  onSelect: (format: ExportFormat) => void;
  label?: string;
  className?: string;
  // Replaces the default "Download ⌄" trigger, e.g. for the larger "Export All" button.
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={
          className ||
          "inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-700 hover:bg-zinc-50"
        }
      >
        {children ?? (
          <>
            {label}
            <ChevronDown className="size-4 text-zinc-600" />
          </>
        )}
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-2 w-40 overflow-hidden rounded-xl bg-white py-1 shadow-2xl shadow-black/15 ring-1 ring-zinc-100"
        >
          {FORMATS.map((format) => (
            <button
              key={format}
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onSelect(format);
              }}
              className="block w-full px-4 py-2 text-left text-sm text-zinc-800 hover:bg-zinc-50"
            >
              {FORMAT_LABEL[format]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
