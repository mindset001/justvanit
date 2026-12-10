"use client";

import { useState } from "react";
import { User, X } from "lucide-react";

export function AttendTicketModal({
  ticketId,
  onClose,
  onProceed,
}: {
  ticketId: string;
  onClose: () => void;
  onProceed: (name: string) => void;
}) {
  const [name, setName] = useState("");
  const ready = name.trim().length > 0;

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

        <div className="mx-auto flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-50 to-purple-50">
          <div className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white">
            <User className="size-7" fill="currentColor" strokeWidth={1.5} />
          </div>
        </div>

        <form
          className="mt-6 flex flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            if (ready) onProceed(name.trim());
          }}
        >
          <p className="text-xl font-bold text-zinc-900">Ticket : {ticketId}</p>
          <p className="mt-2 text-sm text-zinc-600">This help ticket is being attended to by?</p>

          <label className="mt-6 flex flex-col gap-2">
            <span className="text-sm font-semibold text-zinc-900">Customer Support Name</span>
            <input
              type="text"
              autoFocus
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 px-3.5 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <button
            type="submit"
            disabled={!ready}
            className="mt-8 w-full rounded-full bg-blue-600 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300 disabled:hover:bg-blue-300"
          >
            Proceed
          </button>
        </form>
      </div>
    </div>
  );
}
