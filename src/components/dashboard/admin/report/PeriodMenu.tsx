"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { PERIODS, type PeriodKey } from "@/lib/adminReport";

export function PeriodMenu({ value, onChange }: { value: PeriodKey; onChange: (value: PeriodKey) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const current = PERIODS.find((p) => p.key === value) ?? PERIODS[0];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs text-zinc-800 hover:bg-zinc-50"
      >
        <CalendarDays className="size-4 text-zinc-600" />
        {value === "all" ? "All Time" : current.label}
        <ChevronDown className="size-4 text-zinc-700" />
      </button>
      {open && (
        <div
          role="listbox"
          className="absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-2xl bg-white py-2 shadow-2xl shadow-black/15 ring-1 ring-zinc-100"
        >
          {PERIODS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              role="option"
              aria-selected={value === key}
              onClick={() => {
                onChange(key);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-zinc-50 ${
                value === key ? "font-semibold text-indigo-600" : "text-zinc-700"
              }`}
            >
              <CalendarDays className="size-4 text-zinc-500" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
