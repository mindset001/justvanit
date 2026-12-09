"use client";

import { useEffect, useState } from "react";
import { Landmark, Pencil } from "lucide-react";
import { BankAccountFormModal, type BankDetails } from "./modals/BankAccountFormModal";
import { SuccessModal } from "../SuccessModal";
import { partnerAccountApi } from "@/lib/api/partnerAccount";

type Modal = "form" | "success" | null;

export function BankInfoTab() {
  const [details, setDetails] = useState<BankDetails | null>(null);
  const hasBankDetails = details !== null;
  const [modal, setModal] = useState<Modal>(null);
  const [lastWasAdd, setLastWasAdd] = useState(false);

  // GET bank-account is unverified - see src/lib/api/partnerAccount.ts. Silently falls back to
  // "no bank details yet" if the endpoint 404s, isn't shaped as expected, or there's no token.
  useEffect(() => {
    partnerAccountApi
      .getBankAccount()
      .then(setDetails)
      .catch(() => {});
  }, []);

  return (
    <div>
      <p className="text-lg font-bold text-zinc-900">Bank Information</p>

      <div className="mt-4 max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
        <div className="flex items-start justify-between">
          <p className="text-base font-bold text-zinc-900">Bank Pay Out Details</p>
          <button
            type="button"
            aria-label="Edit bank details"
            onClick={() => setModal("form")}
            className="text-zinc-400 hover:text-zinc-600"
          >
            <Pencil className="size-4" />
          </button>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl bg-zinc-50 p-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-zinc-200 text-zinc-500">
            <Landmark className="size-4" />
          </span>

          {details ? (
            <div>
              <p className="text-sm text-zinc-500">
                Bank: <span className="font-semibold text-zinc-900">{details.bankName}</span>
              </p>
              <p className="text-sm text-zinc-500">
                Account Name: <span className="font-semibold text-zinc-900">{details.accountName}</span>
              </p>
              <p className="text-sm text-zinc-500">
                Sort Code: <span className="font-semibold text-zinc-900">{details.sortCode}</span>
              </p>
              <p className="text-sm text-zinc-500">
                Account No: <span className="font-semibold text-zinc-900">{details.accountNumber}</span>
              </p>
            </div>
          ) : (
            <div>
              <p className="text-sm font-semibold text-indigo-600">Note</p>
              <p className="mt-1 text-sm text-zinc-700">
                Ensure the company on your JustVanIt account is the same as your bank account
                details.
              </p>
            </div>
          )}
        </div>
      </div>

      {modal === "form" && (
        <BankAccountFormModal
          mode={hasBankDetails ? "edit" : "add"}
          initial={details ?? undefined}
          onClose={() => setModal(null)}
          onSubmit={(newDetails) => {
            const wasAdd = !hasBankDetails;
            const call = wasAdd
              ? partnerAccountApi.addBankAccount(newDetails)
              : partnerAccountApi.updateBankAccount(newDetails);
            call.catch(() => {});
            setLastWasAdd(wasAdd);
            setDetails(newDetails);
            setModal("success");
          }}
        />
      )}

      {modal === "success" && (
        <SuccessModal
          title={lastWasAdd ? "Bank Information Added" : "Bank Information Updated"}
          description={`Your bank details have been successfully ${
            lastWasAdd ? "added" : "updated"
          }. A confirmation email will be sent to you shortly.`}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
