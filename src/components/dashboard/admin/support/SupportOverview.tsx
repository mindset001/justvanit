"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, ChevronDown, Headset } from "lucide-react";
import { ADMIN_TICKETS, TICKET_STATUSES, TICKET_SUMMARY, type AdminTicket, type TicketStatus } from "@/lib/adminTickets";
import { formatShortDate } from "@/lib/kyc";
import { AdminStatCard, TrendNote } from "../AdminStatCard";
import { FilterMenu, Pagination, SearchInput, SortHeader, sortRows, usePagination, useSort } from "../TableControls";
import { TicketStatusBadge } from "./TicketStatusBadge";

type SortKey = "id" | "userName" | "subject" | "handler" | "status" | "date";
type StatusFilter = TicketStatus | "all";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "id", label: "Ticket ID" },
  { key: "userName", label: "User Details" },
  { key: "subject", label: "Subject" },
  { key: "handler", label: "Handler" },
  { key: "status", label: "Status" },
  { key: "date", label: "Date" },
];

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  ...TICKET_STATUSES.map((s) => ({ value: s, label: s })),
];

const sortValue = (t: AdminTicket, key: SortKey) => t[key] ?? "";

export function SupportOverview() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("all");
  const { sort, toggle } = useSort<SortKey>();

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = ADMIN_TICKETS.filter(
      (t) =>
        (filter === "all" || t.status === filter) &&
        (!q || [t.id, t.userName, t.userId, t.subject, t.handler ?? ""].some((v) => v.toLowerCase().includes(q)))
    );
    return sortRows(filtered, sort, sortValue);
  }, [query, filter, sort]);

  const pager = usePagination(rows);
  const { total, new: fresh, active, resolved } = TICKET_SUMMARY;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold text-zinc-900">Support Centre</p>
          <p className="mt-1 text-sm text-zinc-500">Attend &amp; Keep track of all complaint here.</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          <CalendarDays className="size-4 text-zinc-400" />
          All
          <ChevronDown className="size-4 text-zinc-400" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          label="Total Ticket"
          icon={Headset}
          value={String(total.count)}
          footer={
            <TrendNote vs={false}>
              <span className="font-semibold text-emerald-500">{total.change}</span> Vs Last Week
            </TrendNote>
          }
        />
        <AdminStatCard
          label="New Ticket"
          icon={Headset}
          value={String(fresh.count)}
          footer={<p className="text-[11px] text-zinc-500">New and require attention</p>}
        />
        <AdminStatCard
          label="Active Ticket"
          icon={Headset}
          value={String(active.count)}
          footer={<p className="text-[11px] text-zinc-500">Being handled</p>}
        />
        <AdminStatCard
          label="Resolved Ticket"
          icon={Headset}
          value={String(resolved.count)}
          footer={<p className="text-[11px] text-zinc-500">Resolved &amp; Completed</p>}
        />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xl font-bold text-zinc-900">Support Ticket</p>
          <p className="mt-1 text-sm text-zinc-500">Oversee all ticket activity here.</p>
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
            options={FILTERS}
            onChange={(value) => {
              setFilter(value);
              pager.setPage(0);
            }}
          />
        </div>
      </div>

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
              {pager.visible.length === 0 && (
                <tr>
                  <td colSpan={COLUMNS.length} className="py-12 text-center text-zinc-400">
                    No tickets match your search.
                  </td>
                </tr>
              )}
              {pager.visible.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => router.push(`/admin/dashboard/support/${t.id}`)}
                  className="cursor-pointer border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50"
                >
                  <td className="py-4 pl-6 pr-4 text-zinc-800">{t.id}</td>
                  <td className="py-4 pr-4">
                    <p className="font-medium text-zinc-900">{t.userName}</p>
                    <p className="text-xs text-zinc-500">{t.userId}</p>
                  </td>
                  <td className="py-4 pr-4 text-zinc-800">{t.subject}</td>
                  <td className="py-4 pr-4 text-zinc-800">{t.handler ?? "Nil"}</td>
                  <td className="py-4 pr-4">
                    <TicketStatusBadge status={t.status} />
                  </td>
                  <td className="whitespace-nowrap py-4 pr-6 text-zinc-500">{formatShortDate(t.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination pager={pager} />
    </div>
  );
}
