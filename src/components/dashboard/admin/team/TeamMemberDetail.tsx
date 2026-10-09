"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CalendarDays, CircleCheck, EllipsisVertical, Mail, Phone, User, UserCircle, UserX } from "lucide-react";
import { TEAM_ACTIVITY, TEAM_STATUS_LABEL, type TeamActivity, type TeamMember, type TeamStatus } from "@/lib/adminTeam";
import { formatLongDate } from "@/lib/kyc";
import { SuccessModal } from "../../partner/SuccessModal";
import { FilterMenu, Pagination, SearchInput, SortHeader, sortRows, usePagination, useSort } from "../TableControls";
import { TeamHeader } from "./TeamHeader";
import { TeamDeactivateModal } from "./TeamDeactivateModal";

type Modal = "reason" | "deactivated" | "activated" | null;
type ActivitySortKey = keyof TeamActivity;

const ACTIVITY_COLUMNS: { key: ActivitySortKey; label: string }[] = [
  { key: "type", label: "Activity Type" },
  { key: "details", label: "Details" },
  { key: "amount", label: "Amount" },
  { key: "status", label: "Status" },
  { key: "date", label: "Date" },
];

const ACTIVITY_FILTERS = [
  { value: "all", label: "All" },
  { value: "Successful", label: "Successful" },
  { value: "Completed", label: "Completed" },
  { value: "Pending", label: "Pending" },
];

const STATUS_TEXT: Record<TeamStatus, string> = {
  active: "text-emerald-600",
  inactive: "text-amber-500",
  deactivated: "text-red-600",
};
const STATUS_PILL: Record<TeamStatus, string> = {
  active: "bg-emerald-50",
  inactive: "bg-amber-50",
  deactivated: "bg-red-50",
};

const ACTIVITY_TONE: Record<TeamActivity["status"], string> = {
  Successful: "bg-emerald-50 text-emerald-600",
  Completed: "bg-emerald-50 text-emerald-600",
  Pending: "bg-amber-50 text-amber-500",
};

function ActivityLog() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const { sort, toggle } = useSort<ActivitySortKey>();

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = TEAM_ACTIVITY.filter(
      (a) => (filter === "all" || a.status === filter) && (!q || [a.type, a.details, a.status].some((v) => v.toLowerCase().includes(q)))
    );
    return sortRows(filtered, sort, (a, key) => a[key]);
  }, [query, filter, sort]);
  const pager = usePagination(rows, 5);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-zinc-900">Activity</h2>
          <p className="mt-1 text-sm text-zinc-500">Oversee all user activity here.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={query}
            onChange={(value) => {
              setQuery(value);
              pager.setPage(0);
            }}
          />
          <FilterMenu
            value={filter}
            options={ACTIVITY_FILTERS}
            onChange={(value) => {
              setFilter(value);
              pager.setPage(0);
            }}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-100">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100">
                {ACTIVITY_COLUMNS.map(({ key, label }, i) => (
                  <SortHeader key={key} label={label} sortKey={key} sort={sort} onSort={toggle} first={i === 0} />
                ))}
              </tr>
            </thead>
            <tbody>
              {pager.visible.length === 0 && (
                <tr>
                  <td colSpan={ACTIVITY_COLUMNS.length} className="py-12 text-center text-zinc-400">
                    No activity found.
                  </td>
                </tr>
              )}
              {pager.visible.map((a, i) => (
                <tr key={i} className="border-b border-zinc-100 last:border-b-0">
                  <td className="py-5 pl-6 pr-4 text-zinc-800">{a.type}</td>
                  <td className="py-5 pr-4 text-zinc-800">{a.details}</td>
                  <td className="py-5 pr-4 text-zinc-800">{a.amount}</td>
                  <td className="py-5 pr-4">
                    <span className={`inline-block rounded-full px-3 py-1.5 text-sm font-medium ${ACTIVITY_TONE[a.status]}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="py-5 pr-6 text-zinc-800">{a.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Pagination pager={pager} />
    </section>
  );
}

export function TeamMemberDetail({ member }: { member: TeamMember }) {
  const [status, setStatus] = useState(member.status);
  const [modal, setModal] = useState<Modal>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const info = [
    { label: "Full Name", value: member.name, icon: User },
    { label: "Email", value: member.email, icon: Mail },
    { label: "Phone Number", value: member.phone, icon: Phone },
    { label: "No. of Permissions", value: String(member.permissionCount), icon: CircleCheck },
  ];
  const menuItem = "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-zinc-800 hover:bg-zinc-50";

  return (
    <div className="flex flex-col gap-6">
      <TeamHeader backHref="/admin/dashboard/team" title="Team Member Information" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <section className="rounded-3xl bg-white p-6 ring-1 ring-zinc-100 sm:min-h-52">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-4">
              <span className="size-16 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-purple-600" aria-hidden="true" />
              <div>
                <p className="text-2xl font-bold text-zinc-900">{member.name}</p>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-zinc-800">
                  {member.id}
                  <span className="rounded-full border border-indigo-600 px-2 py-0.5 text-[11px] font-medium text-zinc-900">
                    {member.role}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1.5 text-sm font-medium ${STATUS_PILL[status]} ${STATUS_TEXT[status]}`}>
                {TEAM_STATUS_LABEL[status]}
              </span>
              <div ref={menuRef} className="relative">
                <button
                  type="button"
                  aria-label="Team member actions"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((o) => !o)}
                  className="flex size-8 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                >
                  <EllipsisVertical className="size-4" />
                </button>
                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 z-20 mt-2 w-52 overflow-hidden rounded-xl bg-white py-1 shadow-2xl shadow-black/15 ring-1 ring-zinc-100"
                  >
                    <Link href={`/admin/dashboard/team/${member.id}/edit`} role="menuitem" className={menuItem}>
                      <UserCircle className="size-4 text-zinc-500" />
                      Assign New Role
                    </Link>
                    {status === "deactivated" ? (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMenuOpen(false);
                          setStatus("active");
                          setModal("activated");
                        }}
                        className={menuItem}
                      >
                        <UserCircle className="size-4 text-zinc-500" />
                        Activate User
                      </button>
                    ) : (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMenuOpen(false);
                          setModal("reason");
                        }}
                        className={menuItem}
                      >
                        <UserX className="size-4 text-zinc-500" />
                        Deactivate User
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 text-sm">
            <CalendarDays className="mt-0.5 size-5 text-zinc-600" />
            <div>
              <p className="font-medium text-zinc-900">Joined</p>
              <p className="mt-1 text-zinc-600">{formatLongDate(member.joinedAt)}</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 ring-1 ring-zinc-100">
          <h2 className="flex items-center gap-2 text-xl font-bold text-zinc-900">
            <UserCircle className="size-6" />
            User Information
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            {info.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-start gap-3 text-sm">
                <Icon className="mt-0.5 size-5 shrink-0 text-zinc-600" />
                <div className="min-w-0">
                  <p className="font-medium text-zinc-900">{label}</p>
                  <p className="mt-1 break-words text-zinc-600">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ActivityLog />

      {modal === "reason" && (
        <TeamDeactivateModal
          onClose={() => setModal(null)}
          onSend={() => {
            setStatus("deactivated");
            setModal("deactivated");
          }}
        />
      )}
      {modal === "deactivated" && <SuccessModal title="Account Deactivated !!!" onClose={() => setModal(null)} />}
      {modal === "activated" && (
        <SuccessModal
          title="Account Activated !!!"
          description="This account has been activated, a mail would be sent to the user to notify them."
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
