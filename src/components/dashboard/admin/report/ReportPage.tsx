"use client";

import { useState } from "react";
import { FileDown, FileSpreadsheet, HandCoins, Truck, Users } from "lucide-react";
import {
  REPORT_DEMAND,
  REPORT_STATS as S,
  buildOverviewTables,
  isoDate,
  metricTable,
  PERIODS,
  type PeriodKey,
} from "@/lib/adminReport";
import { exportReport, type ExportFormat, type ReportTable } from "@/lib/reportExport";
import { EarningChart } from "../../partner/EarningChart";
import { AdminStatCard, TrendNote } from "../AdminStatCard";
import { DemandServices } from "../DemandServices";
import { MONTHLY_JOBS, MonthlyJobsChart } from "../MonthlyJobsChart";
import { DownloadMenu } from "./DownloadMenu";
import { PeriodMenu } from "./PeriodMenu";
import { ReportGenerator } from "./ReportGenerator";

// No backend endpoint exists yet for admin-wide earning activity; stays empty until one does.
const EARNINGS_SERIES: { date: string; value: number }[] = [];

const money = (n: number) => `£ ${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function ReportPage() {
  const [period, setPeriod] = useState<PeriodKey>("all");
  const [generating, setGenerating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const periodLabel = PERIODS.find((p) => p.key === period)?.label ?? "All";
  const heading = (title: string) => `${title} · ${period === "all" ? "All time" : periodLabel}`;

  // The figures on the page are aggregates that don't change with the period yet, so the period is
  // recorded in the file's heading rather than pretending to filter the numbers.
  const download = (title: string, tables: ReportTable[], format: ExportFormat) => {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const ok = exportReport(format, `justvanit-${slug}-${isoDate(new Date())}`, heading(title), tables);
    setNotice(ok ? null : "Your browser blocked the PDF window. Allow pop-ups for this site and try again.");
  };

  const menu = (title: string, tables: ReportTable[]) => (
    <DownloadMenu onSelect={(format) => download(title, tables, format)} />
  );

  const trend = (previous: string) => <TrendNote>{previous} vs Last Month</TrendNote>;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold text-zinc-900">Report Management</p>
          <p className="mt-1 text-sm text-zinc-500">
            Here are the latest insight and overview from your customer interactions
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PeriodMenu value={period} onChange={setPeriod} />
          <DownloadMenu
            onSelect={(format) => download("All reports", buildOverviewTables({ monthly: MONTHLY_JOBS, earnings: EARNINGS_SERIES }), format)}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-base text-zinc-900 hover:bg-zinc-50"
          >
            <FileDown className="size-5" />
            Export All
          </DownloadMenu>
          <button
            type="button"
            onClick={() => setGenerating(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <FileSpreadsheet className="size-5" />
            Generate report
          </button>
        </div>
      </div>

      {notice && <p role="alert" className="-mt-3 text-sm text-red-500">{notice}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          label="Total Users"
          icon={Users}
          value={String(S.totalUsers.value)}
          badge={S.totalUsers.change}
          badgeTone="green"
          footer={trend(S.totalUsers.previous)}
          action={menu("Total Users", [metricTable("Total Users", [["Total Users", S.totalUsers.value, S.totalUsers.change]])])}
        />
        <AdminStatCard
          label="Total Customers"
          icon={Users}
          value={String(S.customers.value)}
          badge={S.customers.change}
          footer={trend(S.customers.previous)}
          action={menu("Total Customers", [metricTable("Total Customers", [["Total Customers", S.customers.value, S.customers.change]])])}
        />
        <AdminStatCard
          label="Total Partners"
          icon={Users}
          value={String(S.partners.value)}
          badge={S.partners.change}
          badgeTone="green"
          footer={trend(S.partners.previous)}
          action={menu("Total Partners", [metricTable("Total Partners", [["Total Partners", S.partners.value, S.partners.change]])])}
        />
        <AdminStatCard
          label="Team Members"
          icon={Users}
          value={String(S.team.value)}
          action={menu("Team Members", [metricTable("Team Members", [["Team Members", S.team.value]])])}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          label="Total Jobs"
          icon={Truck}
          value={String(S.totalJobs.value)}
          badge={S.totalJobs.change}
          badgeTone="green"
          footer={trend(S.totalJobs.previous)}
          action={menu("Total Jobs", [metricTable("Total Jobs", [["Total Jobs", S.totalJobs.value, S.totalJobs.change]])])}
        />
        <AdminStatCard
          label="Completed Jobs"
          icon={Truck}
          iconClassName="text-emerald-600"
          value={String(S.completed.value)}
          badge={S.completed.change}
          badgeTone="green"
          footer={trend(S.completed.previous)}
          action={menu("Completed Jobs", [metricTable("Completed Jobs", [["Completed Jobs", S.completed.value, S.completed.change]])])}
        />
        <AdminStatCard
          label="Active Jobs"
          icon={Truck}
          value={String(S.active.value)}
          badge={S.active.change}
          badgeTone="blue"
          highlight="indigo"
          footer={<p className="text-[11px] text-zinc-500">{S.active.pending} New Order - Pending Acceptance</p>}
          action={menu("Active Jobs", [metricTable("Active Jobs", [["Active Jobs", S.active.value, S.active.change]])])}
        />
        <AdminStatCard
          label="Declined / Cancelled"
          icon={Truck}
          value={String(S.declined)}
          extraValue={String(S.cancelled)}
          action={menu("Declined and Cancelled Jobs", [
            metricTable("Declined and Cancelled Jobs", [
              ["Declined Jobs", S.declined],
              ["Cancelled Jobs", S.cancelled],
            ]),
          ])}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_24rem]">
        <MonthlyJobsChart
          actions={menu("Jobs by month", buildOverviewTables({ monthly: MONTHLY_JOBS, earnings: EARNINGS_SERIES }).filter((t) => t.title === "Jobs by Month"))}
        />
        <DemandServices
          services={REPORT_DEMAND}
          action={menu("Demand moving services", buildOverviewTables({ monthly: MONTHLY_JOBS, earnings: EARNINGS_SERIES }).filter((t) => t.title === "Demand Moving Services"))}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "All Earnings", value: S.earnings },
          { label: "Profit", value: S.profit },
          { label: "Total Payout", value: S.payout },
          { label: "Escrow Held", value: S.escrow },
        ].map(({ label, value }) => (
          <AdminStatCard
            key={label}
            label={label}
            icon={HandCoins}
            value={money(value)}
            action={menu(label, [metricTable(label, [[`${label} (£)`, value]])])}
          />
        ))}
      </div>

      <EarningChart
        data={EARNINGS_SERIES}
        hasData={false}
        action={menu("Earning activity", [
          {
            title: "Earning Activity",
            columns: ["Date", "Earnings (£)"],
            rows: EARNINGS_SERIES.map((d) => [d.date, d.value]),
          },
        ])}
      />

      {generating && <ReportGenerator onClose={() => setGenerating(false)} />}
    </div>
  );
}
