"use client";

import { useState } from "react";
import { FormModalShell, Field } from "./FormModalShell";
import { MultiSelect } from "@/components/ui/MultiSelect";
import { MOVING_TYPES } from "@/components/landing/QuoteForm";
import { CITIES, VEHICLE_TYPES } from "@/components/landing/PartnerForm";
import type { UpdateOperationalInfoPayload } from "@/lib/api/partnerAccount";

const FIELD_CLASS =
  "w-full rounded-xl border border-zinc-200 py-3.5 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

export function UpdateOperationalInfoModal({
  initial,
  onClose,
  onSubmit,
}: {
  initial?: Partial<UpdateOperationalInfoPayload>;
  onClose: () => void;
  onSubmit: (payload: UpdateOperationalInfoPayload) => void;
}) {
  const [movingServices, setMovingServices] = useState<string[]>(initial?.movingServices ?? []);
  const [fleetSize, setFleetSize] = useState(initial?.fleetSize ? String(initial.fleetSize) : "");
  const [vehicles, setVehicles] = useState<string[]>(initial?.vehicles ?? []);
  const [operationalBound, setOperationalBound] = useState<string[]>(initial?.operationalBound ?? []);

  return (
    <FormModalShell
      title="Update Operational Information"
      sectionTitle="Operation Information"
      description="Revise your company's operational details to enhance efficiency and streamline processes."
      onClose={onClose}
      onSubmit={() =>
        onSubmit({ movingServices, fleetSize: Number(fleetSize) || 0, vehicles, operationalBound })
      }
    >
      <Field label="Select Moving Service" required>
        <MultiSelect
          value={movingServices}
          onChange={setMovingServices}
          options={MOVING_TYPES}
          placeholder="Select Moving Type"
          panelTitle="Moving Services"
          triggerClassName={FIELD_CLASS}
        />
      </Field>
      <Field label="Number of Fleets">
        <input
          type="number"
          min={0}
          placeholder="0"
          value={fleetSize}
          onChange={(e) => setFleetSize(e.target.value)}
          className={FIELD_CLASS}
        />
      </Field>
      <Field label="Select Vehicles in Operation" required>
        <MultiSelect
          value={vehicles}
          onChange={setVehicles}
          options={VEHICLE_TYPES}
          placeholder="Select Moving Vehicles"
          panelTitle="Vehicles"
          triggerClassName={FIELD_CLASS}
        />
      </Field>
      <Field label="Select Operational Bounds" required>
        <MultiSelect
          value={operationalBound}
          onChange={setOperationalBound}
          options={CITIES}
          placeholder="Select all cities you serve"
          panelTitle="Operational Bounds"
          triggerClassName={FIELD_CLASS}
        />
      </Field>
    </FormModalShell>
  );
}
