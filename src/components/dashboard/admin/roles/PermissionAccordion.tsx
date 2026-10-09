"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { PERMISSION_GROUPS } from "@/lib/adminRoles";

function Checkbox({
  label,
  checked,
  indeterminate = false,
  onChange,
  large = false,
}: {
  label: string;
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  large?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={`inline-flex cursor-pointer items-center gap-3 text-zinc-900 ${large ? "text-base" : "text-sm"}`}>
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-5 cursor-pointer rounded border-zinc-400 accent-indigo-600"
      />
      {label}
    </label>
  );
}

export function PermissionAccordion({ value, onChange }: { value: string[]; onChange: (next: string[]) => void }) {
  const [open, setOpen] = useState<string[]>(PERMISSION_GROUPS.slice(0, 2).map((g) => g.id));

  const toggleOpen = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const toggle = (id: string, on: boolean) => onChange(on ? [...value, id] : value.filter((v) => v !== id));
  const toggleGroup = (ids: string[], on: boolean) =>
    onChange(on ? [...new Set([...value, ...ids])] : value.filter((v) => !ids.includes(v)));

  return (
    <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-zinc-100">
      {PERMISSION_GROUPS.map((group) => {
        const ids = group.permissions.map((p) => p.id);
        const selected = ids.filter((id) => value.includes(id)).length;
        const isOpen = open.includes(group.id);
        const Chevron = isOpen ? ChevronUp : ChevronDown;

        return (
          <section key={group.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleOpen(group.id)}
              className="flex w-full items-center justify-between gap-4 bg-indigo-50 px-4 py-4 text-left"
            >
              <span>
                <span className="block text-lg font-bold text-zinc-900">{group.title}</span>
                <span className="mt-1 block text-sm text-zinc-700">{group.description}</span>
              </span>
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                <Chevron className="size-4" />
              </span>
            </button>

            {isOpen && (
              <div className="bg-zinc-50/60 px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-base uppercase text-zinc-700">{group.title}</p>
                  <Checkbox
                    large
                    label="Select All"
                    checked={selected === ids.length}
                    indeterminate={selected > 0 && selected < ids.length}
                    onChange={(on) => toggleGroup(ids, on)}
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                  {group.permissions.map((p) => (
                    <Checkbox
                      key={p.id}
                      label={p.label}
                      checked={value.includes(p.id)}
                      onChange={(on) => toggle(p.id, on)}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
