"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CloudDownload, CloudUpload, User, UserPlus, UserX, Users, UsersRound } from "lucide-react";
import { TEAM_MEMBERS, type TeamMember } from "@/lib/adminTeam";
import { AdminStatCard } from "../AdminStatCard";
import { Pagination, SortHeader, sortRows, usePagination, useSort } from "../TableControls";
import { primaryButton, secondaryButton } from "./TeamHeader";
import { TeamStatusBadge } from "./TeamStatusBadge";

type SortKey = "name" | "email" | "phone" | "role" | "activities" | "status";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone Number" },
  { key: "role", label: "Role" },
  { key: "activities", label: "No. of Activities" },
  { key: "status", label: "Status" },
];

const sortValue = (m: TeamMember, key: SortKey) => m[key];

function MemberTable({ members }: { members: TeamMember[] }) {
  const router = useRouter();
  const { sort, toggle } = useSort<SortKey>();
  const pager = usePagination(sortRows(members, sort, sortValue));

  return (
    <>
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-100">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100">
                {COLUMNS.map(({ key, label }, i) => (
                  <SortHeader key={key} label={label} sortKey={key} sort={sort} onSort={toggle} first={i === 0} />
                ))}
              </tr>
            </thead>
            <tbody>
              {pager.visible.map((m) => {
                const href = `/admin/dashboard/team/${m.id}`;
                return (
                  <tr
                    key={m.id}
                    onClick={() => router.push(href)}
                    className="cursor-pointer border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50"
                  >
                    <td className="py-4 pl-6 pr-4">
                      <Link
                        href={href}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-3 text-zinc-800 hover:text-indigo-600"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-700">
                          <User className="size-4" />
                        </span>
                        {m.name}
                      </Link>
                    </td>
                    <td className="py-4 pr-4 text-zinc-800">{m.email}</td>
                    <td className="whitespace-nowrap py-4 pr-4 text-zinc-800">{m.phone}</td>
                    <td className="py-4 pr-4 text-zinc-800">{m.role}</td>
                    <td className="py-4 pr-4 text-zinc-800">{m.activities}</td>
                    <td className="py-4 pr-6">
                      <TeamStatusBadge status={m.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <Pagination pager={pager} />
    </>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-wrap items-stretch justify-center gap-6 py-16">
      <Link
        href="/admin/dashboard/team/new"
        className="flex w-72 flex-col items-center rounded-2xl border border-indigo-300 bg-indigo-50 p-6 text-center transition-colors hover:bg-indigo-100/70"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white">
          <UserPlus className="size-7" />
        </span>
        <p className="mt-4 text-xl font-bold text-zinc-900">Add Team Member</p>
        <p className="mt-2 text-sm text-zinc-800">
          Add team members individually and assign specific roles for tailored access and responsibilities.
        </p>
      </Link>
      <Link
        href="/admin/dashboard/team/import"
        className="flex w-72 flex-col items-center rounded-2xl border border-indigo-200 bg-white p-6 text-center transition-colors hover:bg-indigo-50/40"
      >
        <span className="flex size-16 items-center justify-center rounded-full text-indigo-200">
          <CloudDownload className="size-14" strokeWidth={1.5} />
        </span>
        <p className="mt-4 text-xl font-bold text-zinc-900">Import CSV</p>
        <p className="mt-2 text-sm text-zinc-800">
          Import a CSV file to quickly add multiple team members and manage their roles efficiently.
        </p>
      </Link>
    </div>
  );
}

export function TeamOverview({ hasData = true }: { hasData?: boolean }) {
  const members = hasData ? TEAM_MEMBERS : [];
  const count = (status: TeamMember["status"]) => members.filter((m) => m.status === status).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold text-zinc-900">Team Management</p>
          <p className="mt-1 max-w-md text-sm text-zinc-500">
            Oversee your instructors and staff, track performance, and manage team roles with ease.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/dashboard/team/import" className={secondaryButton}>
            <CloudUpload className="size-4" />
            Import CSV
          </Link>
          <Link href="/admin/dashboard/team/new" className={primaryButton}>
            <UserPlus className="size-4" />
            Add
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard label="All Team Member" icon={UsersRound} value={String(members.length)} />
        <AdminStatCard label="Active Team Member" icon={Users} value={String(count("active"))} />
        <AdminStatCard label="Inactive Team Member" icon={User} value={String(count("inactive"))} />
        <AdminStatCard label="Deactivated Member" icon={UserX} value={String(count("deactivated"))} />
      </div>

      {members.length > 0 ? <MemberTable members={members} /> : <EmptyState />}
    </div>
  );
}
