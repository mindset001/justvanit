"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, Banknote, BadgeCheck, CalendarDays, ChevronDown, Locate, Star, Truck, User, Users } from "lucide-react";
import { ADMIN_ORDERS, ORDER_SUMMARY, type AdminOrder } from "@/lib/adminOrders";
import { formatMoney } from "@/lib/adminPartners";
import { initialsOf } from "@/lib/kyc";
import type { JobStatus } from "@/lib/movingManagement";
import { AdminStatCard, TrendNote } from "../AdminStatCard";
import { Pagination, SearchInput, usePagination } from "../TableControls";

const TABS: { key: JobStatus; label: string }[] = [
  { key: "active", label: "Active Jobs" },
  { key: "completed", label: "Completed Jobs" },
  { key: "cancelled", label: "Declined & Cancel Jobs" },
];

export function PartnerAvatar({ partner, className = "size-10" }: { partner: AdminOrder["partner"]; className?: string }) {
  return partner.avatar === "truck" ? (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-navy-900 text-white ${className}`}>
      <Truck className="size-1/2" />
    </span>
  ) : (
    <span
      className={`flex shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white ${className}`}
    >
      {initialsOf(partner.name)}
    </span>
  );
}

function OrderCard({ order }: { order: AdminOrder }) {
  const { job, partner } = order;
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-200">
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-500">
          <span>Tracking ID</span>
          <span className="font-semibold text-zinc-900">{job.trackingId}</span>
          <span className="text-zinc-300">|</span>
          <span className="font-medium text-zinc-900">{job.date}</span>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-zinc-600 sm:flex-nowrap">
              <Locate className="size-4 shrink-0 text-zinc-400" />
              Moving From <span className="w-full pl-6 font-semibold text-zinc-900 sm:w-auto sm:pl-0">{job.from}</span>
            </div>
            <div className="mx-auto my-1 flex size-6 items-center justify-center rounded-full border border-zinc-200 text-zinc-500">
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

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 bg-sky-50/60 px-5 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <PartnerAvatar partner={partner} />
          <p className="text-base font-semibold text-zinc-900">{partner.name}</p>
          {partner.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] text-blue-700 ring-1 ring-blue-100">
              <BadgeCheck className="size-3.5 fill-blue-700 text-white" />
              Verified
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-xs text-zinc-700">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            {partner.rating} Star rating
          </span>
        </div>
        <Link
          href={`/admin/dashboard/orders/${job.id}`}
          className="rounded-full border border-zinc-200 bg-white px-5 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export function OrdersOverview() {
  const [tab, setTab] = useState<JobStatus>("active");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ADMIN_ORDERS.filter(
      ({ job, partner }) =>
        job.status === tab &&
        (!q || [job.trackingId, job.from, job.to, partner.name].some((v) => v.toLowerCase().includes(q)))
    );
  }, [tab, query]);

  const pager = usePagination(rows, 5);
  const { total, completed, active, earnings, cancelled } = ORDER_SUMMARY;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold text-zinc-900">Order Management</p>
          <p className="mt-1 text-sm text-zinc-500">
            Here are the latest insight and overview from your customer interactions
          </p>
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <AdminStatCard
          label="Total Job Order"
          icon={Users}
          value={String(total.count)}
          badge={total.change}
          footer={<TrendNote>{total.previous} Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Completed Job Order"
          icon={Users}
          value={String(completed.count)}
          badge={completed.change}
          badgeTone="green"
          footer={<TrendNote>{completed.previous} Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Active Job Orders"
          icon={Truck}
          value={String(active.count)}
          badge={active.change}
          badgeTone="blue"
          highlight="indigo"
          footer={<p className="text-[11px] text-zinc-500">{active.resubmitted} Partners resubmitted document</p>}
        />
        <AdminStatCard
          label="Total Earning"
          icon={Banknote}
          value={formatMoney(earnings.amount).replace("£", "£ ")}
          badge={earnings.change}
          badgeTone="green"
          footer={<TrendNote>£{earnings.higherBy} higher Last Month</TrendNote>}
        />
        <AdminStatCard label="Cancelled Job Order" icon={User} value={String(cancelled.count)} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" className="inline-flex max-w-full flex-wrap rounded-2xl bg-zinc-100 p-2">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => {
                setTab(key);
                pager.setPage(0);
              }}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                tab === key
                  ? "border border-indigo-600 bg-white font-semibold text-zinc-900"
                  : "border border-transparent text-zinc-500 hover:text-zinc-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <SearchInput
          value={query}
          onChange={(value) => {
            setQuery(value);
            pager.setPage(0);
          }}
        />
      </div>

      <div className="flex flex-col gap-4">
        {pager.visible.length === 0 && <p className="py-12 text-center text-sm text-zinc-400">No orders found.</p>}
        {pager.visible.map((order) => (
          <OrderCard key={order.job.id} order={order} />
        ))}
      </div>

      <Pagination pager={pager} />
    </div>
  );
}
