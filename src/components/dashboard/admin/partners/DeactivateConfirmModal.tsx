"use client";

import { Trash2, X } from "lucide-react";

export function DeactivateConfirmModal({
  title = "Deactivate this Account?",
  description = "Are you sure you want to deactivate this Account ???",
  confirmLabel = "Deactivate Account",
  destructive = false,
  onClose,
  onConfirm,
}: {
  title?: string;
  description?: string;
  confirmLabel?: string;
  destructive?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-8 text-center shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 text-zinc-400 hover:text-zinc-600"
        >
          <X className="size-5" />
        </button>

        <div className="mx-auto flex size-36 items-center justify-center rounded-full bg-gradient-to-br from-indigo-50 to-purple-50">
          <div className="flex size-28 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600">
            <Trash2 className="size-12 text-sky-300" strokeWidth={1.5} />
          </div>
        </div>

        <p className="mt-6 text-xl font-bold text-zinc-900">{title}</p>
        <p className="mt-2 text-sm text-zinc-600">{description}</p>

        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            onClick={onConfirm}
            className={`flex-1 rounded-full border py-3 text-sm font-semibold transition-colors ${
              destructive
                ? "border-red-500 text-red-600 hover:bg-red-50"
                : "border-indigo-500 text-zinc-900 hover:bg-indigo-50"
            }`}
          >
            {confirmLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
