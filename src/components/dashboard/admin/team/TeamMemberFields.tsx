"use client";

import { Check } from "lucide-react";
import { Select } from "@/components/ui/Select";
import { ALL_PERMISSIONS, TEAM_ROLES, permissionsFor } from "@/lib/adminTeam";

const inputClass =
  "w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

function Permission({ label, on }: { label: string; on: boolean }) {
  return (
    <span className="flex items-center gap-3 text-sm text-zinc-500">
      <span
        role="checkbox"
        aria-checked={on}
        aria-disabled="true"
        aria-label={label}
        className={`flex size-6 items-center justify-center rounded border ${on ? "border-zinc-300 bg-zinc-50 text-zinc-400" : "border-zinc-200"}`}
      >
        {on && <Check className="size-4" />}
      </span>
      {label}
    </span>
  );
}

export function TeamMemberFields({
  name,
  email,
  role,
  errors,
  onName,
  onEmail,
  onRole,
}: {
  name: string;
  email: string;
  role: string;
  errors: { name?: string; email?: string };
  onName: (value: string) => void;
  onEmail: (value: string) => void;
  onRole: (value: string) => void;
}) {
  const granted = permissionsFor(role);

  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <section className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 sm:p-5">
        <h2 className="text-lg font-bold text-zinc-900">Team Member Information</h2>
        <p className="mt-2 text-sm text-zinc-700">
          Please share the details of the team members below to send out invitations and add them to the group.
        </p>

        <label className="mt-5 block">
          <span className="text-sm font-semibold text-zinc-900">Name</span>
          <input
            type="text"
            value={name}
            placeholder="John Doe"
            onChange={(e) => onName(e.target.value)}
            aria-invalid={!!errors.name}
            className={`${inputClass} mt-2 ${errors.name ? "border-red-400" : "border-zinc-300"}`}
          />
          {errors.name && <span className="mt-1 block text-xs text-red-500">{errors.name}</span>}
        </label>

        <label className="mt-4 block">
          <span className="text-sm font-semibold text-zinc-900">Email</span>
          <input
            type="email"
            value={email}
            placeholder="johndoe@gmail.com"
            onChange={(e) => onEmail(e.target.value)}
            aria-invalid={!!errors.email}
            className={`${inputClass} mt-2 ${errors.email ? "border-red-400" : "border-zinc-300"}`}
          />
          {errors.email && <span className="mt-1 block text-xs text-red-500">{errors.email}</span>}
        </label>
      </section>

      <section className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 sm:p-5">
        <h2 className="text-lg font-bold text-zinc-900">Assign Role</h2>
        <div className="mt-4">
          <Select
            value={role}
            onChange={onRole}
            options={TEAM_ROLES.map((r) => r.name)}
            placeholder="Select a role"
            triggerClassName="bg-zinc-100 !rounded-lg !py-3 text-base"
          />
        </div>

        <div className="mt-5 flex flex-col gap-4">
          <Permission label="All Permissions" on={granted.length === ALL_PERMISSIONS.length} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {ALL_PERMISSIONS.map((permission) => (
              <Permission key={permission} label={permission} on={granted.includes(permission)} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
