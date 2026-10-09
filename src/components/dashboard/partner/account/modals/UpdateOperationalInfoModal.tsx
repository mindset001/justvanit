"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FormModalShell, Field, FIELD_CLASS } from "./FormModalShell";

export function UpdateOperationalInfoModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: () => void;
}) {
  const [fleets, setFleets] = useState("");

  return (
    <FormModalShell
      title="Update Operational Information"
      sectionTitle="Operation Information"
      description="Revise your company's operational details to enhance efficiency and streamline processes."
      onClose={onClose}
      onSubmit={onSubmit}
    >
      <Field label="Select Moving Service" required>
        <div className="relative">
          <select
            required
            defaultValue=""
            className={`${FIELD_CLASS} appearance-none bg-white pr-10`}
          >
            <option value="" disabled>
              Select Moving Type
            </option>
            <option>Residential &amp; Apartment Moving</option>
            <option>Commercial &amp; Office Moving</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4.5 -translate-y-1/2 text-zinc-400" />
        </div>
      </Field>
      <Field label="Number of Fleets">
        <input
          type="number"
          min={0}
          placeholder="0"
          value={fleets}
          onChange={(e) => setFleets(e.target.value)}
          className={FIELD_CLASS}
        />
      </Field>
      <Field label="Select Vehicles in Operation" required>
        <div className="relative">
          <select
            required
            defaultValue=""
            className={`${FIELD_CLASS} appearance-none bg-white pr-10`}
          >
            <option value="" disabled>
              Select Moving Vehicles
            </option>
            <option>Ford Van</option>
            <option>3-Wheeler</option>
            <option>Luton Van (Tail Lift)</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4.5 -translate-y-1/2 text-zinc-400" />
        </div>
      </Field>
      <Field label="Select Operational Bounds" required>
        <div className="relative">
          <select
            required
            defaultValue=""
            className={`${FIELD_CLASS} appearance-none bg-white pr-10`}
          >
            <option value="" disabled>
              Select all cities you serve
            </option>
            <option>Manchester</option>
            <option>London</option>
            <option>Birmingham</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4.5 -translate-y-1/2 text-zinc-400" />
        </div>
      </Field>
    </FormModalShell>
  );
}
