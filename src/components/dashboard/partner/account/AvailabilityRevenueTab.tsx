"use client";

import { useState } from "react";
import { Pencil, Timer, Wallet } from "lucide-react";
import { AvailabilityFormModal } from "./modals/AvailabilityFormModal";
import { RevenueFormModal } from "./modals/RevenueFormModal";
import { SuccessModal } from "../SuccessModal";

// Availability, time slots and rates aren't available from the API yet, so nothing is shown as set.
const DAYS: { label: string; state: "primary" | "selected" | "off" }[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
].map((label) => ({ label, state: "off" }));

const TIME_SLOTS: string[] = [];

type Modal = "availability-form" | "availability-success" | "revenue-form" | "revenue-success" | null;

export function AvailabilityRevenueTab() {
  const [modal, setModal] = useState<Modal>(null);

  return (
    <div>
      <p className="text-lg font-bold text-zinc-900">Availability &amp; Revenue Structure Settings</p>

      <div className="mt-4 flex max-w-md flex-col gap-4">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
          <div className="flex items-start justify-between">
            <p className="flex items-center gap-2 text-base font-bold text-zinc-900">
              <span className="flex size-8 items-center justify-center rounded-full ring-1 ring-zinc-200 text-zinc-500">
                <Timer className="size-4" />
              </span>
              Availability Settings
            </p>
            <button
              type="button"
              aria-label="Edit availability"
              onClick={() => setModal("availability-form")}
              className="text-zinc-400 hover:text-zinc-600"
            >
              <Pencil className="size-4" />
            </button>
          </div>

          <p className="mt-5 text-sm font-semibold text-zinc-900">Availability</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {DAYS.map(({ label, state }) => (
              <span
                key={label}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                  state === "primary"
                    ? "bg-indigo-600 text-white"
                    : state === "selected"
                      ? "border border-zinc-900 text-zinc-900"
                      : "text-zinc-300"
                }`}
              >
                {label}
              </span>
            ))}
          </div>

          <p className="mt-5 text-sm font-semibold text-zinc-900">Time Slots</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TIME_SLOTS.length === 0 && <span className="text-sm text-zinc-400">Not set</span>}
            {TIME_SLOTS.map((slot) => (
              <span key={slot} className="rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
                {slot}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
          <div className="flex items-start justify-between">
            <p className="flex items-center gap-2 text-base font-bold text-zinc-900">
              <span className="flex size-8 items-center justify-center rounded-full ring-1 ring-zinc-200 text-zinc-500">
                <Wallet className="size-4" />
              </span>
              Revenue Structure Settings
            </p>
            <button
              type="button"
              aria-label="Edit revenue structure"
              onClick={() => setModal("revenue-form")}
              className="text-zinc-400 hover:text-zinc-600"
            >
              <Pencil className="size-4" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-zinc-400">Base Hourly Rate (Inc. 2 Crew)</p>
              <p className="mt-0.5 text-lg font-bold text-zinc-400">Not set</p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Mileage Rate (Out of Area)</p>
              <p className="mt-0.5 text-lg font-bold text-zinc-400">Not set</p>
            </div>
          </div>
        </div>
      </div>

      {modal === "availability-form" && (
        <AvailabilityFormModal onClose={() => setModal(null)} onSubmit={() => setModal("availability-success")} />
      )}
      {modal === "availability-success" && (
        <SuccessModal
          title="Availability Updated"
          description="You have successfully updated your availability. A confirmation email will be sent to you shortly."
          onClose={() => setModal(null)}
        />
      )}

      {modal === "revenue-form" && (
        <RevenueFormModal onClose={() => setModal(null)} onSubmit={() => setModal("revenue-success")} />
      )}
      {modal === "revenue-success" && (
        <SuccessModal
          title="Revenue Structure Updated"
          description="You have successfully updated your revenue structure and pricing. A confirmation email will be sent to you shortly. Please use the new pricing details for your future transactions."
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
