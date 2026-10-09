"use client";

import { CalendarDays, ChevronDown, RefreshCw } from "lucide-react";
import { StatCard } from "../StatCard";
import { EarningChart } from "../EarningChart";
import { TransactionsTable } from "./TransactionsTable";
import { usePartnerProfile } from "@/lib/auth/usePartnerProfile";

export function EarningsPage({ companyName }: { companyName?: string }) {
  const profile = usePartnerProfile();
  const displayName = companyName ?? profile.name;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-bold text-zinc-900">Hello, {displayName}</p>
          <p className="mt-1 text-sm text-zinc-500">
            Here are the latest insight and overview from your customer interactions
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          <CalendarDays className="size-4 text-zinc-400" />
          All
          <ChevronDown className="size-4 text-zinc-400" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="All Earnings" value="£ 42,961.93" change="+15%" changeLabel="Vs Last Week" icon={RefreshCw} hasData />
        <StatCard label="Total Net Earning" value="£ 42,961.93" change="+15%" changeLabel="Vs Last Week" icon={RefreshCw} hasData />
        <StatCard label="Net Payout" value="£ 40,000.00" change="+15%" changeLabel="Vs Last Week" icon={RefreshCw} hasData />
        <StatCard label="Escrow Held" value="£ 2,960.00" change="+15%" changeLabel="Vs Last Week" icon={RefreshCw} hasData />
      </div>

      <EarningChart />

      <TransactionsTable />
    </div>
  );
}
