"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, Locate, Truck } from "lucide-react";
import { partnerRequestsApi, type MovingRequest } from "@/lib/api/partnerRequests";
import { getErrorMessage } from "@/lib/api/errors";
import { FormError } from "@/components/ui/FormError";
import { SuccessModal } from "../SuccessModal";
import { ResubmitQuoteModal } from "../ResubmitQuoteModal";

type ModalState = "accepted" | "quote-form" | "quote-submitted" | null;

export function RequestListCard({
  request,
  onActionSuccess,
}: {
  request: MovingRequest;
  onActionSuccess: () => void;
}) {
  const router = useRouter();
  const [modal, setModal] = useState<ModalState>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const showActions = request.status !== "declined";

  const accept = async () => {
    setActionError(null);
    setBusy(true);
    try {
      await partnerRequestsApi.acceptRequest(request.id);
      setModal("accepted");
      onActionSuccess();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const submitQuote = async (amount: string) => {
    setActionError(null);
    setBusy(true);
    try {
      await partnerRequestsApi.submitQuote(request.id, { amount: Number(amount) });
      setModal("quote-submitted");
      onActionSuccess();
    } catch (err) {
      setActionError(getErrorMessage(err));
      setModal(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white ring-1 ring-zinc-100">
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-x-2 text-sm text-zinc-500">
          <span>Tracking ID</span>
          <span className="font-semibold text-zinc-900">{request.trackingId}</span>
          <span className="text-zinc-300">|</span>
          <span>{request.date}</span>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-zinc-600 sm:flex-nowrap">
              <Locate className="size-4 shrink-0 text-zinc-400" />
              Moving From <span className="w-full pl-6 font-semibold text-zinc-900 sm:w-auto sm:pl-0">{request.from}</span>
            </div>
            <div className="my-1 mx-auto flex size-6 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
              <ArrowDown className="size-3.5" />
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-zinc-600 sm:flex-nowrap">
              <Truck className="size-4 shrink-0 text-zinc-400" />
              Moving To <span className="w-full pl-6 font-semibold text-zinc-900 sm:w-auto sm:pl-0">{request.to}</span>
            </div>
          </div>

          <div className="hidden self-stretch border-l border-zinc-200 sm:block" />

          <div className="sm:pl-6 sm:text-right">
            <p className="text-sm text-zinc-500">Estimated Price</p>
            <p className="text-2xl font-bold text-zinc-900">£{request.estimatedPrice}</p>
          </div>

          {request.quotedPrice !== null && (
            <>
              <div className="hidden self-stretch border-l border-zinc-200 sm:block" />
              <div className="sm:pl-6 sm:text-right">
                <p className="text-sm text-zinc-500">Quoted Price</p>
                <p className="text-2xl font-bold text-zinc-900">£{request.quotedPrice}</p>
              </div>
            </>
          )}
        </div>

        {actionError && (
          <div className="mt-4">
            <FormError message={actionError} />
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 rounded-b-2xl border-t border-zinc-100 bg-zinc-50 px-5 py-4">
        <button
          type="button"
          onClick={() => router.push(`/partner/dashboard/requests/${request.id}`)}
          className="rounded-full border border-zinc-200 px-5 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
        >
          View Details
        </button>
        {showActions && (
          <>
            <button
              type="button"
              disabled={busy}
              onClick={() => setModal("quote-form")}
              className="rounded-full border border-zinc-200 px-5 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Submit Quote
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={accept}
              className="rounded-full bg-indigo-600 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Accept
            </button>
          </>
        )}
      </div>

      {modal === "accepted" && (
        <SuccessModal
          title="Moving Order Accepted"
          description="You've accepted the moving request. The customer has been notified to pay and secure the booking. Once payment is confirmed, the order will be finalized and added to your Moving Tasks for execution."
          onClose={() => setModal(null)}
        />
      )}

      {modal === "quote-form" && <ResubmitQuoteModal onClose={() => setModal(null)} onSubmit={submitQuote} />}

      {modal === "quote-submitted" && (
        <SuccessModal
          title="Quote Submitted"
          description="We've sent an email to the customer about the new quote."
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
