"use client";

import { useState } from "react";
import { FormModalShell, Field, FIELD_CLASS } from "./FormModalShell";

export type BankDetails = {
  accountName: string;
  sortCode: string;
  accountNumber: string;
};

export function BankAccountFormModal({
  mode,
  onClose,
  onSubmit,
}: {
  mode: "add" | "edit";
  onClose: () => void;
  onSubmit: (details: BankDetails) => void;
}) {
  const [accountName, setAccountName] = useState("");
  const [sortCode, setSortCode] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  return (
    <FormModalShell
      title={mode === "add" ? "Add Pay Out Account" : "Edit Pay Out Account"}
      sectionTitle="Bank Information"
      description="Provide your Business / Company account details to process your payout"
      onClose={onClose}
      onSubmit={() => onSubmit({ accountName, sortCode, accountNumber })}
    >
      <Field label="Account Name" required>
        <input
          type="text"
          required
          placeholder="Account Name"
          value={accountName}
          onChange={(e) => setAccountName(e.target.value)}
          className={FIELD_CLASS}
        />
      </Field>
      <Field label="Sort Code" required>
        <input
          type="text"
          required
          placeholder="Sort Code"
          value={sortCode}
          onChange={(e) => setSortCode(e.target.value)}
          className={FIELD_CLASS}
        />
      </Field>
      <Field label="Account Number" required>
        <input
          type="text"
          required
          placeholder="Account Number"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          className={FIELD_CLASS}
        />
      </Field>
    </FormModalShell>
  );
}
