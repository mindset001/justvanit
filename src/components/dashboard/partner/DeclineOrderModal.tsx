"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function DeclineOrderModal({
  title = "Decline Order",
  onClose,
  onSubmit,
}: {
  title?: string;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}) {
  const [reason, setReason] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl">
        <div className="flex items-start justify-between">
          <p className="text-2xl font-bold text-zinc-900">{title}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-zinc-400 hover:text-zinc-600"
          >
            <X className="size-5" />
          </button>
        </div>

        <form
          className="mt-6 flex flex-col gap-6"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(reason);
          }}
        >
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-zinc-900">Provide a Reason</span>
            <textarea
              rows={4}
              required
              placeholder="Enter a Reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full resize-none rounded-xl border border-zinc-200 py-3.5 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <button
            type="submit"
            disabled={!reason.trim()}
            className="w-full rounded-full bg-indigo-600 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
