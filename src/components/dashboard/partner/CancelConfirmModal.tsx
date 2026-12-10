"use client";

import { X } from "lucide-react";

export function CancelConfirmModal({
  onClose,
  onConfirm,
}: {
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl">
        <div className="flex items-start justify-between">
          <p className="text-2xl font-bold text-zinc-900">Cancel Order</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-zinc-400 hover:text-zinc-600"
          >
            <X className="size-5" />
          </button>
        </div>

        <p className="mt-6 text-center text-sm leading-relaxed text-zinc-500">
          Are you certain you want to cancel this order? Please note that canceling without a
          valid reason may result in a fine and penalties on your account, potentially impacting
          your rating.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-full border border-indigo-500 py-3 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
          >
            Cancel Order
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full bg-indigo-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
