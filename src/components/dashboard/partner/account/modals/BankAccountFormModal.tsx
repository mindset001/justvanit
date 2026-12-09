"use client";

import { useEffect, useState } from "react";
import { FormModalShell, Field, FIELD_CLASS } from "./FormModalShell";
import { Select } from "@/components/ui/Select";
import { publicReferenceApi } from "@/lib/api/publicReference";

// Static fallback, shaped like the live bank-list response, for when that call fails.
const FALLBACK_BANKS = ["Barclays Bank UK PLC", "HSBC UK Bank plc", "Lloyds Banking Group", "NatWest Group"];

export type BankDetails = {
  accountName: string;
  bankName: string;
  sortCode: string;
  accountNumber: string;
};

export function BankAccountFormModal({
  mode,
  initial,
  onClose,
  onSubmit,
}: {
  mode: "add" | "edit";
  initial?: Partial<BankDetails>;
  onClose: () => void;
  onSubmit: (details: BankDetails) => void;
}) {
  const [accountName, setAccountName] = useState(initial?.accountName ?? "");
  const [bankName, setBankName] = useState(initial?.bankName ?? "");
  const [sortCode, setSortCode] = useState(initial?.sortCode ?? "");
  const [accountNumber, setAccountNumber] = useState(initial?.accountNumber ?? "");
  const [banks, setBanks] = useState<string[]>([]);

  useEffect(() => {
    publicReferenceApi
      .getBankList()
      .then((res) => setBanks(res.banks.map((b) => b.bankName)))
      .catch(() => {});
  }, []);

  const bankOptions = banks.length ? banks : FALLBACK_BANKS;

  return (
    <FormModalShell
      title={mode === "add" ? "Add Pay Out Account" : "Edit Pay Out Account"}
      sectionTitle="Bank Information"
      description="Provide your Business / Company account details to process your payout"
      onClose={onClose}
      onSubmit={() => onSubmit({ accountName, bankName, sortCode, accountNumber })}
    >
      <Field label="Bank Name" required>
        <Select
          value={bankName}
          onChange={setBankName}
          options={bankOptions}
          placeholder="Select your bank"
          triggerClassName={FIELD_CLASS}
        />
      </Field>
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
