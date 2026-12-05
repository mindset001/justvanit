"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FormModalShell, Field, FIELD_CLASS } from "./FormModalShell";
import type { UpdateCompanyProfilePayload } from "@/lib/api/partnerAccount";

export function UpdateCompanyProfileModal({
  initial,
  onClose,
  onSubmit,
}: {
  initial?: Partial<UpdateCompanyProfilePayload>;
  onClose: () => void;
  onSubmit: (payload: UpdateCompanyProfilePayload) => void;
}) {
  const [companyName, setCompanyName] = useState(initial?.companyName ?? "");
  const [regNo, setRegNo] = useState(initial?.companyHouseRegistrationNumber ?? "");
  const [phone, setPhone] = useState(initial?.phoneNumber ?? "");

  return (
    <FormModalShell
      title="Update Company Profile"
      sectionTitle="Company Information"
      description="Provide your Business / Company account details to process your payout"
      onClose={onClose}
      onSubmit={() =>
        onSubmit({ companyName: companyName.trim(), companyHouseRegistrationNumber: regNo.trim(), phoneNumber: phone.trim() })
      }
    >
      <Field label="Registered Company Name" required>
        <input
          type="text"
          required
          placeholder="e.g. London Elite Removal Ltd"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className={FIELD_CLASS}
        />
      </Field>
      <Field label="Companies House Reg. No.">
        <input
          type="text"
          placeholder="e.g. 12345678"
          value={regNo}
          onChange={(e) => setRegNo(e.target.value)}
          className={FIELD_CLASS}
        />
      </Field>
      <Field label="Companies Phone Number">
        <div className="flex overflow-hidden rounded-xl border border-zinc-200 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
          <span className="flex items-center gap-1 bg-indigo-50 px-4 text-sm font-semibold text-zinc-700">
            UK
            <ChevronDown className="size-3.5 text-zinc-400" />
          </span>
          <input
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full py-3.5 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
          />
        </div>
      </Field>
    </FormModalShell>
  );
}
