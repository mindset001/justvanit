"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { EllipsisVertical, ShieldCheck, User, UserPlus, Users } from "lucide-react";
import { ROLES, roleTitle, type AdminRole } from "@/lib/adminRoles";
import { SuccessModal } from "../../partner/SuccessModal";
import { DeactivateConfirmModal } from "../partners/DeactivateConfirmModal";
import { primaryButton } from "../team/TeamHeader";

type Modal = { kind: "confirm" | "done"; roleId: string } | null;

function RoleCard({ role, onDelete }: { role: AdminRole; onDelete: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const deactivated = role.status === "deactivated";
  const item = "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-zinc-800 hover:bg-zinc-50";

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div className={`rounded-2xl bg-zinc-100/60 p-2 ring-1 ring-zinc-100 ${deactivated ? "opacity-70" : ""}`}>
      <div className="flex items-center justify-between gap-2 px-2 pb-2 pt-1">
        <p className="flex items-center gap-2 text-base font-medium text-zinc-900">
          {roleTitle(role)}
          {deactivated && (
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-600">Deactivated</span>
          )}
        </p>
        <div ref={menuRef} className="relative">
          <button
            type="button"
            aria-label={`${roleTitle(role)} actions`}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex size-6 items-center justify-center rounded border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
          >
            <EllipsisVertical className="size-3.5" />
          </button>
          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-xl bg-white py-1 shadow-2xl shadow-black/15 ring-1 ring-zinc-100"
            >
              <Link href={`/admin/dashboard/roles/${role.id}/edit`} role="menuitem" className={item}>
                <User className="size-4 text-zinc-500" />
                Edit Role
              </Link>
              {!deactivated && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete();
                  }}
                  className={item}
                >
                  <User className="size-4 text-zinc-500" />
                  Delete Role
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl bg-white p-3 ring-1 ring-zinc-100">
        <p className="min-h-10 text-sm leading-5 text-zinc-700">{role.description}</p>
        <div className="mt-2 flex items-center justify-between gap-2 text-sm font-medium text-zinc-900">
          <span className="flex items-center gap-1.5">
            <Users className="size-4 text-indigo-600" />
            {role.users} Users
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-emerald-600" />
            {role.permissions.length} Permissions
          </span>
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex justify-center py-20">
      <Link
        href="/admin/dashboard/roles/new"
        className="flex w-72 flex-col items-center rounded-2xl border border-indigo-300 bg-indigo-50/40 p-6 text-center transition-colors hover:bg-indigo-50"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white">
          <UserPlus className="size-7" />
        </span>
        <p className="mt-4 text-xl font-bold text-zinc-900">Create a New Role</p>
        <p className="mt-2 text-sm text-zinc-800">
          Start by creating a new role to manage and oversee all role-related activities here.
        </p>
      </Link>
    </div>
  );
}

export function RolesOverview({ hasData = true }: { hasData?: boolean }) {
  const [roles, setRoles] = useState(hasData ? ROLES : []);
  const [modal, setModal] = useState<Modal>(null);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold text-zinc-900">Role Management</p>
          <p className="mt-1 max-w-lg text-sm text-zinc-500">
            Efficiently manage roles and permissions to ensure smooth control and monitoring of user activities and
            contributions on the platform.
          </p>
        </div>
        <Link href="/admin/dashboard/roles/new" className={primaryButton}>
          <UserPlus className="size-4" />
          Create Role
        </Link>
      </div>

      {roles.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {roles.map((role) => (
            <RoleCard key={role.id} role={role} onDelete={() => setModal({ kind: "confirm", roleId: role.id })} />
          ))}
        </div>
      )}

      {modal?.kind === "confirm" && (
        <DeactivateConfirmModal
          title="Deactivate this Role?"
          description="Are you certain you want to deactivate this role?"
          confirmLabel="Deactivate Role"
          destructive
          onClose={() => setModal(null)}
          onConfirm={() => {
            setRoles((list) => list.map((r) => (r.id === modal.roleId ? { ...r, status: "deactivated" } : r)));
            setModal({ kind: "done", roleId: modal.roleId });
          }}
        />
      )}
      {modal?.kind === "done" && (
        <SuccessModal
          title="Deactivated"
          description="You have successfully deactivated this role."
          actionLabel="Dismiss"
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
