"use client";

import { X } from "lucide-react";

export function Modal({
  open,
  onClose,
  children,
  widthClass = "max-w-sm",
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  widthClass?: string;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className={`relative max-h-[90vh] w-full ${widthClass} overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl`}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-6 top-6 text-zinc-400 hover:text-zinc-600"
        >
          <X className="size-5" />
        </button>
        {children}
      </div>
    </div>
  );
}
