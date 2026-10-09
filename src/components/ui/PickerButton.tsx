"use client";

import { useRef } from "react";

export function PickerButton({
  type,
  value,
  onChange,
  label,
  children,
}: {
  type: "date" | "time";
  value: string;
  onChange: (value: string) => void;
  label: string;
  children: React.ReactNode;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const openPicker = () => {
    const input = inputRef.current;
    if (!input) return;
    if (typeof input.showPicker === "function") input.showPicker();
    else input.click();
  };

  return (
    <>
      <input
        ref={inputRef}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full opacity-0"
      />
      <button
        type="button"
        aria-label={label}
        onClick={openPicker}
        className="absolute right-[5px] top-1/2 flex size-9 -translate-y-1/2 items-center justify-center text-zinc-400 hover:text-zinc-600"
      >
        {children}
      </button>
    </>
  );
}
