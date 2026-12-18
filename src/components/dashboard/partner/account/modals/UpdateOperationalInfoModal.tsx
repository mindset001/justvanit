"use client";

import { useEffect, useState } from "react";
import { FormModalShell, Field } from "./FormModalShell";
import { MultiSelect } from "@/components/ui/MultiSelect";
import { FormError } from "@/components/ui/FormError";
import { publicReferenceApi, type MovingLookups } from "@/lib/api/publicReference";
import { getErrorMessage } from "@/lib/api/errors";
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
  const [lookups, setLookups] = useState<MovingLookups | null>(null);
  const [lookupsError, setLookupsError] = useState<string | null>(null);

  const fetchLookups = () =>
    publicReferenceApi.getMovingLookups().then(setLookups).catch((err) => setLookupsError(getErrorMessage(err)));

  useEffect(() => {
    fetchLookups();
  }, []);

  const retry = () => {
    setLookupsError(null);
    fetchLookups();
  };

  const serviceOptions = lookups?.services ?? [];
  const vehicleOptions = lookups?.vehicleTypes ?? [];
  const cityOptions = lookups?.cities ?? [];

  return (
    <FormModalShell
      title="Update Operational Information"
      sectionTitle="Operation Information"
      description="Revise your company's operational details to enhance efficiency and streamline processes."
      canSubmit={movingServices.length > 0 && vehicles.length > 0 && operationalBound.length > 0}
      onClose={onClose}
      onSubmit={() =>
        onSubmit({ movingServices, fleetSize: Number(fleetSize) || 0, vehicles, operationalBound })
      }
    >
      {lookupsError && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FormError message={`Couldn't load options. ${lookupsError}`} />
          <button
            type="button"
            onClick={retry}
            className="shrink-0 self-start rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:self-auto"
          >
            Retry
          </button>
        </div>
      )}

      <Field label="Select Moving Service" required>
        <MultiSelect
          value={movingServices}
          onChange={setMovingServices}
          options={serviceOptions}
          placeholder="Select Moving Services"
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
          options={vehicleOptions}
          placeholder="Select Moving Vehicles"
          panelTitle="Vehicles"
          triggerClassName={FIELD_CLASS}
        />
      </Field>
      <Field label="Select Operational Bounds" required>
        <MultiSelect
          value={operationalBound}
          onChange={setOperationalBound}
          options={cityOptions}
          placeholder="Select all cities you serve"
          panelTitle="Operational Bounds"
          triggerClassName={FIELD_CLASS}
        />
      </Field>
    </FormModalShell>
  );
}
