import { CalendarDays, ChevronDown, HandCoins, Truck, UserCheck, Users } from "lucide-react";
import { EarningChart } from "../partner/EarningChart";
import { AdminStatCard, TrendNote } from "./AdminStatCard";
import { MonthlyJobsChart } from "./MonthlyJobsChart";
import { DemandServices } from "./DemandServices";
import { TotalUsers } from "./TotalUsers";
import { ActiveCustomersMap } from "./ActiveCustomersMap";

export function AdminOverview() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-bold text-zinc-900">Hello, Administrator</p>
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
          label="Total Customers"
          icon={Users}
          value="822"
          badge="12.5%"
          footer={<TrendNote>250 Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Total Partners"
          icon={Users}
          value="25"
          badge="12.5%"
          footer={<TrendNote>250 Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Total Jobs"
          icon={Users}
          value="300"
          badge="12.5%"
          footer={<TrendNote>250 Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Active Jobs"
          icon={Truck}
          value="8"
          badge="12.5%"
          badgeTone="blue"
          highlight="indigo"
          footer={<p className="text-[11px] text-zinc-500">5 New Order - Pending Acceptance</p>}
        />
        <AdminStatCard label="Declined & Cancel Jobs" icon={Truck} value="0" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          label="Completed Jobs"
          icon={Truck}
          iconClassName="text-emerald-600"
          value="300"
          badge="12.5%"
          badgeTone="green"
          footer={<TrendNote>2 Last Month</TrendNote>}
        />
        <AdminStatCard
          label="All Earnings"
          icon={HandCoins}
          value="£ 42,961.93"
          sparkline
          footer={<TrendNote vs={false}><span className="font-semibold text-emerald-500">+15%</span> Vs Last Week</TrendNote>}
        />
        <AdminStatCard
          label="Total Payout"
          icon={HandCoins}
          value="£ 40,000.00"
          sparkline
          footer={<TrendNote vs={false}><span className="font-semibold text-emerald-500">+15%</span> Vs Last Week</TrendNote>}
        />
        <AdminStatCard
          label="Escrow Held"
          icon={UserCheck}
          value="£ 2,960.00"
          sparkline
          footer={<TrendNote vs={false}><span className="font-semibold text-emerald-500">+15%</span> Vs Last Week</TrendNote>}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_22rem]">
        <MonthlyJobsChart />
        <DemandServices />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[2fr_3fr]">
        <TotalUsers />
        <EarningChart />
      </div>

      <ActiveCustomersMap />
    </div>
  );
}
