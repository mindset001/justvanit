"use client";

import { X } from "lucide-react";

export function FormModalShell({
  title,
  sectionTitle,
  description,
  submitLabel = "Submit",
  widthClass = "max-w-sm",
  canSubmit = true,
  onClose,
  onSubmit,
  children,
}: {
  title: string;
  sectionTitle: string;
  description: string;
  submitLabel?: string;
  widthClass?: string;
  canSubmit?: boolean;
  onClose: () => void;
  onSubmit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className={`w-full ${widthClass} max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl`}>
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

        <div className="mt-6">
          <p className="text-base font-bold text-zinc-900">{sectionTitle}</p>
          <p className="mt-1 text-sm text-zinc-500">{description}</p>
        </div>

        <form
          className="mt-5 flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          {children}
          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full rounded-full bg-indigo-600 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
}

export const FIELD_CLASS =
  "w-full rounded-xl border border-zinc-200 py-3.5 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

export function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-zinc-900">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}
