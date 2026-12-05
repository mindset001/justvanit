"use client";

import { useState } from "react";
import { FormModalShell } from "./FormModalShell";
import type { UpdateRevenueStructurePayload } from "@/lib/api/partnerAccount";

export function RevenueFormModal({
  initial,
  onClose,
  onSubmit,
}: {
  initial?: Partial<UpdateRevenueStructurePayload>;
  onClose: () => void;
  onSubmit: (payload: UpdateRevenueStructurePayload) => void;
}) {
  const [hourlyRate, setHourlyRate] = useState(initial?.baseHourlyRate ? String(initial.baseHourlyRate) : "");
  const [mileageRate, setMileageRate] = useState(initial?.mileageRate ? String(initial.mileageRate) : "");

  return (
    <FormModalShell
      title="Edit Revenue Structure"
      sectionTitle="Revenue Structure"
      description="Set your base rates for the marketplace."
      onClose={onClose}
      onSubmit={() => onSubmit({ baseHourlyRate: Number(hourlyRate) || 0, mileageRate: Number(mileageRate) || 0 })}
    >
      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-zinc-900">
            Base Hourly Rate (Inc. 2 Crew)
            <span className="ml-0.5 text-red-500">*</span>
          </span>
          <div className="flex items-center rounded-xl border border-zinc-200 px-4 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
            <span className="text-sm text-zinc-400">£</span>
            <input
              type="number"
              min={0}
              step="0.01"
              required
              placeholder="0.00"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
              className="w-full bg-transparent py-3.5 pl-1.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            />
          </div>
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-zinc-900">Mileage Rate (Out of Area)</span>
          <div className="flex items-center rounded-xl border border-zinc-200 px-4 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
            <span className="text-sm text-zinc-400">£</span>
            <input
              type="number"
              min={0}
              step="0.01"
              placeholder="0.00"
              value={mileageRate}
              onChange={(e) => setMileageRate(e.target.value)}
              className="w-full bg-transparent py-3.5 pl-1.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            />
          </div>
        </label>
      </div>
    </FormModalShell>
  );
}
