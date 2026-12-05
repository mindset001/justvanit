"use client";

import { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { FormModalShell } from "./FormModalShell";
import type { DayAvailability, UpdateAvailabilityPayload } from "@/lib/api/partnerAccount";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

type Entry = { enabled: boolean; start: string; end: string; period: "AM" | "PM" };

const toInitialState = (initial?: UpdateAvailabilityPayload): Record<string, Entry> => {
  const byDay = new Map(initial?.availability.map((d) => [d.day, d]));
  return Object.fromEntries(
    DAYS.map((day) => {
      const existing = byDay.get(day);
      const slot = existing?.timeSlots[0];
      return [
        day,
        {
          enabled: existing ? existing.isAvailable : day !== "Sunday",
          start: slot?.start ?? "",
          end: slot?.end ?? "",
          period: "AM" as const,
        },
      ];
    })
  );
};

export function AvailabilityFormModal({
  initial,
  onClose,
  onSubmit,
}: {
  initial?: UpdateAvailabilityPayload;
  onClose: () => void;
  onSubmit: (payload: UpdateAvailabilityPayload) => void;
}) {
  const [entries, setEntries] = useState<Record<string, Entry>>(() => toInitialState(initial));

  const toggleDay = (day: string) =>
    setEntries((prev) => ({ ...prev, [day]: { ...prev[day], enabled: !prev[day].enabled } }));
  const update = (day: string, key: "start" | "end" | "period", value: string) =>
    setEntries((prev) => ({ ...prev, [day]: { ...prev[day], [key]: value } }));

  const submit = () => {
    const availability: DayAvailability[] = DAYS.map((day) => {
      const entry = entries[day];
      return {
        day,
        isAvailable: entry.enabled,
        timeSlots:
          entry.enabled && entry.start && entry.end
            ? [{ start: `${entry.start} ${entry.period}`, end: `${entry.end} ${entry.period}` }]
            : [],
      };
    });
    onSubmit({ availability });
  };

  return (
    <FormModalShell
      title="Edit Availability"
      sectionTitle="Availability"
      description="Select and input you availability days and time."
      widthClass="max-w-md"
      onClose={onClose}
      onSubmit={submit}
    >
      <div className="flex flex-col gap-3">
        {DAYS.map((day) => {
          const entry = entries[day];
          return (
            <div key={day} className="flex items-center gap-3">
              <label className="flex w-28 shrink-0 items-center gap-2 text-sm text-zinc-900">
                <input
                  type="checkbox"
                  checked={entry.enabled}
                  onChange={() => toggleDay(day)}
                  className="size-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-200"
                />
                {day}
              </label>

              {entry.enabled ? (
                <>
                  <input
                    type="text"
                    placeholder="09:00"
                    value={entry.start}
                    onChange={(e) => update(day, "start", e.target.value)}
                    className="w-16 rounded-lg border border-zinc-200 py-2 px-2 text-center text-xs text-zinc-500 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none"
                  />
                  <span className="text-zinc-300">—</span>
                  <input
                    type="text"
                    placeholder="09:00"
                    value={entry.end}
                    onChange={(e) => update(day, "end", e.target.value)}
                    className="w-16 rounded-lg border border-zinc-200 py-2 px-2 text-center text-xs text-zinc-500 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none"
                  />
                  <div className="relative shrink-0">
                    <select
                      value={entry.period}
                      onChange={(e) => update(day, "period", e.target.value)}
                      className="appearance-none rounded-lg border border-zinc-200 py-2 pl-2 pr-6 text-xs text-zinc-500 focus:border-indigo-500 focus:outline-none"
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 size-3 -translate-y-1/2 text-zinc-400" />
                  </div>
                </>
              ) : (
                <span className="flex-1 text-sm text-zinc-400">Unavailable</span>
              )}

              <button
                type="button"
                aria-label={`Add another time slot for ${day}`}
                title="Multiple time slots per day aren't supported in this form yet"
                disabled
                className="ml-auto text-zinc-300"
              >
                <Plus className="size-4" />
              </button>
            </div>
          );
        })}
      </div>
    </FormModalShell>
  );
}
