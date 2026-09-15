"use client";

import { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { FormModalShell } from "./FormModalShell";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export function AvailabilityFormModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: () => void;
}) {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(DAYS.map((day) => [day, day !== "Sunday"]))
  );

  const toggleDay = (day: string) => setEnabled((prev) => ({ ...prev, [day]: !prev[day] }));

  return (
    <FormModalShell
      title="Edit Availability"
      sectionTitle="Availability"
      description="Select and input you availability days and time."
      widthClass="max-w-md"
      onClose={onClose}
      onSubmit={onSubmit}
    >
      <div className="flex flex-col gap-3">
        {DAYS.map((day) => (
          <div key={day} className="flex items-center gap-3">
            <label className="flex w-28 shrink-0 items-center gap-2 text-sm text-zinc-900">
              <input
                type="checkbox"
                checked={enabled[day]}
                onChange={() => toggleDay(day)}
                className="size-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-200"
              />
              {day}
            </label>

            {enabled[day] ? (
              <>
                <input
                  type="text"
                  placeholder="09:00"
                  className="w-16 rounded-lg border border-zinc-200 py-2 px-2 text-center text-xs text-zinc-500 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none"
                />
                <span className="text-zinc-300">—</span>
                <input
                  type="text"
                  placeholder="09:00"
                  className="w-16 rounded-lg border border-zinc-200 py-2 px-2 text-center text-xs text-zinc-500 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none"
                />
                <span className="flex items-center gap-1 rounded-lg border border-zinc-200 py-2 px-2 text-xs text-zinc-500">
                  AM
                  <ChevronDown className="size-3 text-zinc-400" />
                </span>
              </>
            ) : (
              <span className="flex-1 text-sm text-zinc-400">Unavailable</span>
            )}

            <button
              type="button"
              aria-label={`Add time slot for ${day}`}
              className="ml-auto text-zinc-400 hover:text-zinc-600"
            >
              <Plus className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </FormModalShell>
  );
}
