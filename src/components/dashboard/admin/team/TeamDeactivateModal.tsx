"use client";

import { useState } from "react";
import { BadgeCheck, Check, X } from "lucide-react";

export function TeamDeactivateModal({ onClose, onSend }: { onClose: () => void; onSend: (reason: string) => void }) {
  const [reason, setReason] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 text-zinc-400 hover:text-zinc-600"
        >
          <X className="size-5" />
        </button>

        <div className="mx-auto flex size-28 items-center justify-center rounded-full bg-gradient-to-br from-indigo-50 to-purple-50">
          <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600">
            <div className="relative flex size-12 items-center justify-center">
              <BadgeCheck className="absolute inset-0 size-12 text-emerald-500" fill="currentColor" stroke="none" />
              <Check className="relative size-5 text-white" strokeWidth={3} />
            </div>
          </div>
        </div>

        <form
          className="mt-5 flex flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            onSend(reason.trim());
          }}
        >
          <p className="text-xl font-bold text-zinc-900">Deactivated Account</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Explain the reason for account deactivation clearly. Inform the user about the specific cause behind their
            account being deactivated.
          </p>

          <label className="mt-5 flex flex-col gap-2">
            <span className="text-sm font-medium text-zinc-900">Kindly provide a reason</span>
            <textarea
              rows={5}
              required
              placeholder="Provide reason."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full resize-none rounded-lg border border-zinc-200 px-3.5 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <button
            type="submit"
            disabled={!reason.trim()}
            className="mt-8 w-full rounded-full bg-blue-600 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
