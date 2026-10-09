"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, BadgeCheck, CheckCircle2, Eye, Locate, Star, Truck, XCircle } from "lucide-react";
import { CUSTOMER_ORDER_IDS } from "@/lib/adminCustomers";
import { formatMoney } from "@/lib/adminPartners";
import { MANAGED_JOBS, type JobStatus, type ManagedJob } from "@/lib/movingManagement";
import { Pagination, usePagination } from "../TableControls";
import anyvanLogo from "../../../../../public/images/anyvan-logo.png";

export const CUSTOMER_JOBS = MANAGED_JOBS.filter((j) => CUSTOMER_ORDER_IDS.includes(j.id));

const CHIP: Record<JobStatus, { label: string; className: string; icon: React.ComponentType<{ className?: string }> }> = {
  active: { label: "Active", className: "bg-blue-50 text-blue-600", icon: CheckCircle2 },
  completed: { label: "Completed", className: "bg-emerald-50 text-emerald-600", icon: CheckCircle2 },
  cancelled: { label: "Cancelled", className: "bg-red-50 text-red-500", icon: XCircle },
};

function OrderCard({ job }: { job: ManagedJob }) {
  const chip = CHIP[job.status];
  const ChipIcon = chip.icon;
  const cancelled = job.status === "cancelled";

  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-200">
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-500">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${chip.className}`}>
            <ChipIcon className="size-3.5" />
            {chip.label}
          </span>
          <span>
            Tracking ID <span className="font-semibold text-zinc-900">{job.trackingId}</span>
          </span>
          <span className="text-zinc-300">|</span>
          <span className="font-medium text-zinc-900">{job.date}</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr_auto] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-zinc-600 sm:flex-nowrap">
              <Locate className="size-4 shrink-0 text-zinc-500" />
              Moving From <span className="w-full pl-6 font-semibold text-zinc-900 sm:w-auto sm:pl-0">{job.from}</span>
            </div>
            <div className={`my-1 flex text-red-400 ${cancelled ? "ml-0 justify-center" : "ml-1.5"}`}>
              {cancelled ? (
                <span className="flex size-6 items-center justify-center rounded-full border border-zinc-200 text-zinc-500">
                  <ArrowDown className="size-3.5" />
                </span>
              ) : (
                <span className="flex flex-col items-center">
                  <span className="h-6 border-l border-dotted border-current" />
                  <ArrowDown className="-mt-1 size-3" />
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-zinc-600 sm:flex-nowrap">
              <Truck className="size-4 shrink-0 text-zinc-500" />
              Moving To <span className="w-full pl-6 font-semibold text-zinc-900 sm:w-auto sm:pl-0">{job.to}</span>
            </div>
          </div>

          <div className="lg:border-l lg:border-zinc-200 lg:pl-6">
            <span className="inline-flex rounded-md bg-sky-50 px-2 py-1 ring-1 ring-sky-100">
              <Image src={anyvanLogo} alt="ANYVAN" className="h-3.5 w-auto" />
            </span>
            <p className="mt-1 text-xl font-medium text-zinc-900">ANYVAN Ltd</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-1 text-sm text-zinc-700">
                <span className="font-semibold">4.4</span>
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <span className="text-xs">( 205 Reviews )</span>
              </p>
              {cancelled ? (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">Fully Refunded</span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
                  <BadgeCheck className="size-4 fill-emerald-600 text-white" />
                  Payment Released
                </span>
              )}
            </div>
          </div>

          <div className="lg:border-l lg:border-zinc-200 lg:pl-6 lg:pr-4">
            <p className="text-base text-zinc-800">{cancelled ? "Quoted Price" : "Total Price"}</p>
            <p className="text-3xl font-bold text-zinc-900">{formatMoney(job.payment.grossQuotedAmount).replace(".00", "")}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-zinc-100 bg-zinc-50 px-5 py-3">
        <Link
          href={`/admin/dashboard/orders/${job.id}`}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-100"
        >
          <Eye className="size-4" />
          View Details
        </Link>
      </div>
    </div>
  );
}

export function CustomerOrderHistory({ query, filter }: { query: string; filter: string }) {
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CUSTOMER_JOBS.filter(
      (j) =>
        (filter === "all" || j.status === filter) &&
        (!q || [j.trackingId, j.from, j.to].some((v) => v.toLowerCase().includes(q)))
    );
  }, [query, filter]);
  const pager = usePagination(rows, 5);

  return (
    <div className="flex flex-col gap-4">
      {pager.visible.length === 0 && <p className="py-12 text-center text-sm text-zinc-400">No orders found.</p>}
      {pager.visible.map((job) => (
        <OrderCard key={job.id} job={job} />
      ))}
      <Pagination pager={pager} />
    </div>
  );
}
