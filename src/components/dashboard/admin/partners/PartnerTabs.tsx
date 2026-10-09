"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowDown, Locate, Truck } from "lucide-react";
import { MANAGED_JOBS, type JobStatus, type ManagedJob } from "@/lib/movingManagement";
import { TRANSACTIONS, type Transaction } from "@/lib/transactions";
import { SUPPORT_TICKETS } from "@/lib/supportTickets";
import { Pagination, SortHeader, sortRows, usePagination, useSort } from "../TableControls";

const matches = (q: string, ...fields: string[]) => {
  const needle = q.trim().toLowerCase();
  return !needle || fields.some((f) => f.toLowerCase().includes(needle));
};

const ORDER_CHIP: Record<JobStatus, { label: string; className: string }> = {
  active: { label: "Active", className: "border-blue-200 bg-blue-50 text-blue-600" },
  completed: { label: "Completed", className: "border-emerald-200 bg-emerald-50 text-emerald-600" },
  cancelled: { label: "Cancelled", className: "border-red-200 bg-red-50 text-red-500" },
};

function OrderCard({ partnerId, job }: { partnerId: string; job: ManagedJob }) {
  const chip = ORDER_CHIP[job.status];
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-200">
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-500">
          <span>Tracking ID</span>
          <span className="font-semibold text-zinc-900">{job.trackingId}</span>
          <span className="text-zinc-300">|</span>
          <span>{job.date}</span>
          <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${chip.className}`}>{chip.label}</span>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-zinc-600 sm:flex-nowrap">
              <Locate className="size-4 shrink-0 text-zinc-400" />
              Moving From <span className="w-full pl-6 font-semibold text-zinc-900 sm:w-auto sm:pl-0">{job.from}</span>
            </div>
            <div className="mx-auto my-1 flex size-6 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
              <ArrowDown className="size-3.5" />
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-zinc-600 sm:flex-nowrap">
              <Truck className="size-4 shrink-0 text-zinc-400" />
              Moving To <span className="w-full pl-6 font-semibold text-zinc-900 sm:w-auto sm:pl-0">{job.to}</span>
            </div>
          </div>

          <div className="hidden self-stretch border-l border-zinc-200 sm:block" />

          <div className="sm:min-w-40 sm:pl-6 sm:text-right">
            <p className="text-sm text-zinc-500">Net Payout</p>
            <p className="text-3xl font-bold text-zinc-900">
              {job.listNetPayout === null ? "£ Nil" : `£${job.listNetPayout}`}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-zinc-100 bg-zinc-50 px-5 py-3">
        <Link
          href={`/admin/dashboard/partners/${partnerId}/orders/${job.id}`}
          className="rounded-full border border-zinc-200 bg-white px-5 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export function OrderHistoryTab({ partnerId, query, filter }: { partnerId: string; query: string; filter: string }) {
  const rows = useMemo(
    () =>
      MANAGED_JOBS.filter(
        (j) => (filter === "all" || j.status === filter) && matches(query, j.trackingId, j.from, j.to)
      ),
    [query, filter]
  );
  const pager = usePagination(rows, 5);

  return (
    <div className="flex flex-col gap-4">
      {pager.visible.length === 0 && <p className="py-12 text-center text-sm text-zinc-400">No orders found.</p>}
      {pager.visible.map((job) => (
        <OrderCard key={job.id} partnerId={partnerId} job={job} />
      ))}
      <Pagination pager={pager} />
    </div>
  );
}

type PaymentSortKey = keyof Transaction;

const PAYMENT_COLUMNS: { key: PaymentSortKey; label: string }[] = [
  { key: "jobId", label: "Job ID" },
  { key: "type", label: "Transaction Type" },
  { key: "amount", label: "Amount" },
  { key: "status", label: "Status" },
  { key: "date", label: "Date" },
];

export function PaymentHistoryTab({ query, filter }: { query: string; filter: string }) {
  const { sort, toggle } = useSort<PaymentSortKey>();
  const rows = useMemo(
    () =>
      sortRows(
        TRANSACTIONS.filter((t) => (filter === "all" || t.status === filter) && matches(query, t.jobId, t.type, t.status)),
        sort,
        (t, key) => t[key]
      ),
    [query, filter, sort]
  );
  const pager = usePagination(rows, 5);

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-100">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100">
                {PAYMENT_COLUMNS.map(({ key, label }, i) => (
                  <SortHeader key={key} label={label} sortKey={key} sort={sort} onSort={toggle} first={i === 0} />
                ))}
              </tr>
            </thead>
            <tbody>
              {pager.visible.length === 0 && (
                <tr>
                  <td colSpan={PAYMENT_COLUMNS.length} className="py-12 text-center text-zinc-400">
                    No transactions found.
                  </td>
                </tr>
              )}
              {pager.visible.map((t, i) => (
                <tr key={i} className="border-b border-zinc-100 last:border-b-0">
                  <td className="py-5 pl-6 pr-4 text-zinc-800">{t.jobId}</td>
                  <td className="py-5 pr-4 text-zinc-800">{t.type}</td>
                  <td className="py-5 pr-4 text-zinc-800">£ {t.amount}</td>
                  <td className="py-5 pr-4">
                    <span
                      className={`inline-block rounded-full px-3 py-1.5 text-sm font-medium ${
                        t.status === "Successful" ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="py-5 pr-6 text-zinc-800">{t.date}</td>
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

export function ComplaintHistoryTab({ query, filter }: { query: string; filter: string }) {
  const tickets = SUPPORT_TICKETS.filter(
    (t) => t.id !== "tx380273094u88" && (filter === "all" || t.status === filter) && matches(query, t.code, t.title, t.preview)
  );

  if (tickets.length === 0) return <p className="py-12 text-center text-sm text-zinc-400">No complaints found.</p>;

  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
      {tickets.map((ticket) => (
        <div key={ticket.id} className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
          <div className="flex items-start justify-between gap-4">
            <p className="font-semibold text-zinc-900">{ticket.code}</p>
            <span
              className={`shrink-0 rounded-full border px-3 py-1 text-sm ${
                ticket.status === "Active"
                  ? "border-indigo-400 text-zinc-900"
                  : "border-emerald-300 bg-emerald-50 text-emerald-700"
              }`}
            >
              {ticket.status}
            </span>
          </div>
          <p className="mt-3 text-sm font-bold text-zinc-900">{ticket.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">{ticket.preview}</p>
          <p className="mt-3 text-xs text-zinc-600">{ticket.timeAgo}</p>
          {ticket.status === "Active" && (
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                View Conversation
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
