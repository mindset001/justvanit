"use client";

import { useState } from "react";
import { Check, Eye, EyeOff } from "lucide-react";
import { SuccessModal } from "../../partner/SuccessModal";

const RULES: { label: string; test: (value: string) => boolean }[] = [
  { label: "One Special Character", test: (v) => /[^A-Za-z0-9]/.test(v) },
  { label: "One Number", test: (v) => /\d/.test(v) },
  { label: "One Uppercase character", test: (v) => /[A-Z]/.test(v) },
  { label: "8 Character Min", test: (v) => v.length >= 8 },
  { label: "One Lowercase character", test: (v) => /[a-z]/.test(v) },
];

const inputClass =
  "w-full rounded-lg border bg-white py-3 pl-4 pr-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

function PasswordField({
  label,
  placeholder,
  value,
  error,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-zinc-900">{label}</span>
      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          autoComplete="off"
          className={`${inputClass} ${error ? "border-red-400" : "border-zinc-300"}`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-700"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  );
}

export function PasswordTab() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ current?: string; next?: string; confirm?: string }>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = {
      current: current ? undefined : "Enter your current password.",
      next: RULES.every((r) => r.test(next)) ? undefined : "Your new password doesn't meet all the requirements.",
      confirm: confirm === next ? undefined : "The passwords do not match.",
    };
    setErrors(found);
    if (found.current || found.next || found.confirm) return;

    // There is no change-password endpoint yet, so this only confirms the form.
    setCurrent("");
    setNext("");
    setConfirm("");
    setDone(true);
  };

  return (
    <div>
      <p className="text-lg text-zinc-900">Password Settings</p>
      <h2 className="mt-6 text-2xl font-bold text-zinc-900">Change Password</h2>

      <form noValidate onSubmit={submit} className="mt-4 flex max-w-md flex-col gap-5">
        <PasswordField label="Current Password" placeholder="Current Password" value={current} error={errors.current} onChange={setCurrent} />

        <div>
          <PasswordField label="New Password" placeholder="Password" value={next} error={errors.next} onChange={setNext} />
          <ul className="mt-2 flex flex-wrap gap-2" aria-label="Password requirements">
            {RULES.map(({ label, test }) => {
              const met = test(next);
              return (
                <li
                  key={label}
                  className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] ${
                    met ? "border-emerald-400 bg-emerald-50 text-emerald-700" : "border-zinc-300 text-zinc-700"
                  }`}
                >
                  {met && <Check className="size-3" aria-label="met" />}
                  {label}
                </li>
              );
            })}
          </ul>
        </div>

        <PasswordField label="Confirm Password" placeholder="Password" value={confirm} error={errors.confirm} onChange={setConfirm} />

        <button
          type="submit"
          className="mt-4 w-1/2 self-end rounded-full bg-blue-600 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Update
        </button>
      </form>

      {done && (
        <SuccessModal
          title="Password Updated"
          description="Your password has been successfully updated. Please use your new password the next time you log in."
          onClose={() => setDone(false)}
        />
      )}
    </div>
  );
}
