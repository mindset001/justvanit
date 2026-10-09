"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCog, UserPlus } from "lucide-react";
import type { AdminRole } from "@/lib/adminRoles";
import { SuccessModal } from "../../partner/SuccessModal";
import { TeamHeader, primaryButton } from "../team/TeamHeader";
import { PermissionAccordion } from "./PermissionAccordion";

const fieldClass =
  "w-full rounded-lg border bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

export function RoleEditor({ role }: { role?: AdminRole }) {
  const router = useRouter();
  const editing = !!role;
  const [name, setName] = useState(role?.name ?? "");
  const [description, setDescription] = useState(role?.description ?? "");
  const [permissions, setPermissions] = useState<string[]>(role?.permissions ?? []);
  const [errors, setErrors] = useState<{ name?: string; permissions?: string }>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      name: name.trim() ? undefined : "Enter a role name.",
      permissions: permissions.length ? undefined : "Select at least one permission.",
    };
    setErrors(next);
    if (!next.name && !next.permissions) setDone(true);
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6">
      <TeamHeader
        backHref="/admin/dashboard/roles"
        title={editing ? "Edit Role" : "Create Role"}
        subtitle={
          editing
            ? "Update the role details and the permissions assigned to the role."
            : "Add new role by providing role details and assign permission to the role."
        }
      >
        <button type="submit" className={primaryButton}>
          {editing ? <UserCog className="size-4" /> : <UserPlus className="size-4" />}
          {editing ? "Update Role" : "Create Role"}
        </button>
      </TeamHeader>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
        <h2 className="text-lg font-bold text-zinc-900">Details</h2>
        <p className="mt-2 text-sm text-zinc-700">Author can access the permission assigned to this role.</p>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_2fr]">
          <label className="block">
            <span className="text-sm font-semibold text-zinc-900">Role Name</span>
            <input
              type="text"
              value={name}
              placeholder="Enter Role name"
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
              className={`${fieldClass} mt-2 ${errors.name ? "border-red-400" : "border-zinc-300"}`}
            />
            {errors.name && <span className="mt-1 block text-xs text-red-500">{errors.name}</span>}
          </label>

          <label className="block">
            <span className="text-sm text-zinc-700">Description</span>
            <textarea
              rows={4}
              value={description}
              placeholder="Enter a description..."
              onChange={(e) => setDescription(e.target.value)}
              className={`${fieldClass} mt-2 resize-none border-zinc-300`}
            />
          </label>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-zinc-900">Assign Permissions</h2>
        {errors.permissions && <p className="mt-1 text-sm text-red-500">{errors.permissions}</p>}
        <div className="mt-4">
          <PermissionAccordion value={permissions} onChange={setPermissions} />
        </div>
      </section>

      {done && (
        <SuccessModal
          title={editing ? "Role Updated !" : "Role Created !"}
          description={
            editing
              ? "The role has been successfully updated in the system."
              : "Congratulations! You've successfully established a new role."
          }
          onClose={() => router.push("/admin/dashboard/roles")}
        />
      )}
    </form>
  );
}
