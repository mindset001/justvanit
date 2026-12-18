"use client";

import { useEffect, useState } from "react";
import { FormModalShell, Field, FIELD_CLASS } from "./FormModalShell";
import { Select } from "@/components/ui/Select";
import { FormError } from "@/components/ui/FormError";
import { publicReferenceApi } from "@/lib/api/publicReference";
import { getErrorMessage } from "@/lib/api/errors";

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
  const [banksError, setBanksError] = useState<string | null>(null);

  const fetchBanks = () =>
    publicReferenceApi
      .getBankList()
      .then((res) => setBanks(res.banks.map((b) => b.bankName)))
      .catch((err) => setBanksError(getErrorMessage(err)));

  useEffect(() => {
    fetchBanks();
  }, []);

  const retry = () => {
    setBanksError(null);
    fetchBanks();
  };

  return (
    <FormModalShell
      title={mode === "add" ? "Add Pay Out Account" : "Edit Pay Out Account"}
      sectionTitle="Bank Information"
      description="Provide your Business / Company account details to process your payout"
      canSubmit={Boolean(bankName && accountName.trim() && sortCode.trim() && accountNumber.trim())}
      onClose={onClose}
      onSubmit={() => onSubmit({ accountName, bankName, sortCode, accountNumber })}
    >
      {banksError && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FormError message={`Couldn't load the bank list. ${banksError}`} />
          <button
            type="button"
            onClick={retry}
            className="shrink-0 self-start rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:self-auto"
          >
            Retry
          </button>
        </div>
      )}

      <Field label="Bank Name" required>
        <Select
          value={bankName}
          onChange={setBankName}
          options={banks}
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
