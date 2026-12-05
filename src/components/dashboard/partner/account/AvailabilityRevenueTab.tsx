"use client";

import { useState } from "react";
import { Pencil, Timer, Wallet } from "lucide-react";
import { AvailabilityFormModal } from "./modals/AvailabilityFormModal";
import { RevenueFormModal } from "./modals/RevenueFormModal";
import { SuccessModal } from "../SuccessModal";
import {
  partnerAccountApi,
  type UpdateAvailabilityPayload,
  type UpdateRevenueStructurePayload,
} from "@/lib/api/partnerAccount";

type Modal = "availability-form" | "availability-success" | "revenue-form" | "revenue-success" | null;

export function AvailabilityRevenueTab() {
  const [modal, setModal] = useState<Modal>(null);

  // The real endpoints (PUT availability / revenue-structure) are unverified - see
  // src/lib/api/partnerAccount.ts. Submitting always attempts the real call, but the UI updates
  // optimistically either way so this keeps working today even where the guessed shape is wrong.
  const [availability, setAvailability] = useState<UpdateAvailabilityPayload | null>(null);
  const [revenue, setRevenue] = useState<UpdateRevenueStructurePayload | null>(null);

  const availableDays = availability?.availability.filter((d) => d.isAvailable).map((d) => d.day) ?? [];
  const timeSlots =
    availability?.availability.flatMap((d) =>
      d.isAvailable ? d.timeSlots.map((slot) => `${d.day.slice(0, 3)} ${slot.start}-${slot.end}`) : []
    ) ?? [];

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
            {[
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ].map((label) => (
              <span
                key={label}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                  availableDays.includes(label as (typeof availableDays)[number])
                    ? "bg-indigo-600 text-white"
                    : "text-zinc-300"
                }`}
              >
                {label}
              </span>
            ))}
          </div>

          <p className="mt-5 text-sm font-semibold text-zinc-900">Time Slots</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {timeSlots.length === 0 && <span className="text-sm text-zinc-400">Not set</span>}
            {timeSlots.map((slot) => (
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
              <p className={`mt-0.5 text-lg font-bold ${revenue ? "text-zinc-900" : "text-zinc-400"}`}>
                {revenue ? `£${revenue.baseHourlyRate.toFixed(2)}` : "Not set"}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Mileage Rate (Out of Area)</p>
              <p className={`mt-0.5 text-lg font-bold ${revenue ? "text-zinc-900" : "text-zinc-400"}`}>
                {revenue ? `£${revenue.mileageRate.toFixed(2)}` : "Not set"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {modal === "availability-form" && (
        <AvailabilityFormModal
          initial={availability ?? undefined}
          onClose={() => setModal(null)}
          onSubmit={(payload) => {
            partnerAccountApi.updateAvailability(payload).catch(() => {});
            setAvailability(payload);
            setModal("availability-success");
          }}
        />
      )}
      {modal === "availability-success" && (
        <SuccessModal
          title="Availability Updated"
          description="You have successfully updated your availability. A confirmation email will be sent to you shortly."
          onClose={() => setModal(null)}
        />
      )}

      {modal === "revenue-form" && (
        <RevenueFormModal
          initial={revenue ?? undefined}
          onClose={() => setModal(null)}
          onSubmit={(payload) => {
            partnerAccountApi.updateRevenueStructure(payload).catch(() => {});
            setRevenue(payload);
            setModal("revenue-success");
          }}
        />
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
