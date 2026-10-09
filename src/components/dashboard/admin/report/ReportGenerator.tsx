"use client";

import { useMemo, useState } from "react";
import { Database, FileDown, FileSpreadsheet, FileText, Table2, Truck, Users, Wallet, X } from "lucide-react";
import {
  buildReportTables,
  estimateReport,
  isoDate,
  rangeDates,
  type RangeKey,
  type ReportType,
} from "@/lib/adminReport";
import { MONTHLY_JOBS } from "../MonthlyJobsChart";
import { DEFAULT_DATA } from "../../partner/EarningChart";
import { exportReport, type ExportFormat } from "@/lib/reportExport";

const TYPES: { key: ReportType; title: string; description: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "user", title: "User Information's", description: "Customers, Moving Partners, & Team Members information.", icon: Users },
  { key: "job", title: "Job Order", description: "New Order, Completed , Active , Cancelled , Declined Order.", icon: Truck },
  { key: "finance", title: "Financial Information", description: "Revenue, Profit, Payout, Escrow", icon: Wallet },
];

const FORMATS: { key: ExportFormat; title: string; note: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "pdf", title: "Executive PDF", note: "Charts", icon: FileText },
  { key: "csv", title: "Audited CSV", note: "Raw Ledger Rows", icon: Table2 },
  { key: "xlsx", title: "Excel (.xlsx)", note: "Pivot Formatted", icon: FileSpreadsheet },
];

const chip = (selected: boolean) =>
  `rounded-lg px-3.5 py-2 text-sm transition-colors ${
    selected ? "bg-blue-700 font-semibold text-white" : "bg-indigo-50 text-zinc-700 hover:bg-indigo-100"
  }`;

function StepHeading({ n, children, hint }: { n: number; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="flex items-center gap-2 text-xs font-bold uppercase text-zinc-900">
        <span className="flex size-5 items-center justify-center rounded-full bg-blue-950 text-[11px] text-white">{n}</span>
        {children}
      </p>
      {hint && <p className="hidden text-xs text-zinc-500 sm:block">{hint}</p>}
    </div>
  );
}

export function ReportGenerator({ onClose }: { onClose: () => void }) {
  const now = new Date();
  const quarter = Math.floor(now.getMonth() / 3) + 1;
  const initial = rangeDates("30d", now);

  const [type, setType] = useState<ReportType>("user");
  const [range, setRange] = useState<RangeKey>("30d");
  const [start, setStart] = useState(initial.start);
  const [end, setEnd] = useState(initial.end);
  const [format, setFormat] = useState<ExportFormat>("pdf");
  const [includePod, setIncludePod] = useState(true);
  const [maskPii, setMaskPii] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const RANGES: { key: RangeKey; label: string }[] = [
    { key: "7d", label: "Last 7 Days" },
    { key: "30d", label: "Last 30 Days" },
    { key: "quarter", label: `This Quarter (Q${quarter})` },
    { key: "ytd", label: `Year-to-Date (${now.getFullYear()})` },
    { key: "custom", label: "Custom Range" },
  ];

  const pickRange = (key: RangeKey) => {
    setRange(key);
    if (key !== "custom") {
      const dates = rangeDates(key, now);
      setStart(dates.start);
      setEnd(dates.end);
    }
  };

  const datesValid = !!start && !!end && start <= end;
  const estimate = useMemo(() => estimateReport(type, start, end), [type, start, end]);

  const generate = () => {
    if (!datesValid) return setNotice("Choose a start date that is on or before the end date.");
    const typeTitle = TYPES.find((t) => t.key === type)?.title.replace("'s", "") ?? "Report";
    const tables = buildReportTables(type, { maskPii, includePod }, { monthly: MONTHLY_JOBS, earnings: DEFAULT_DATA });
    const ok = exportReport(
      format,
      `justvanit-${type}-report-${isoDate(new Date())}`,
      `${typeTitle} report · ${start} to ${end}`,
      tables
    );
    if (!ok) return setNotice("Your browser blocked the PDF window. Allow pop-ups for this site and try again.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <div role="dialog" aria-modal="true" aria-label="Generate and export custom report" className="my-auto max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-zinc-900">Generate &amp; Export Custom Report</h2>
            <p className="mt-1 text-sm text-zinc-800">Configure data parameters, domain filters, and export format.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="text-zinc-700 hover:text-zinc-900">
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-6">
          <StepHeading n={1} hint="Select domain to filter schemas">
            Step 1: Choose report type
          </StepHeading>
          <div role="radiogroup" aria-label="Report type" className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {TYPES.map(({ key, title, description, icon: Icon }) => {
              const selected = type === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setType(key)}
                  className={`relative flex items-start gap-3 rounded-lg border p-3 text-left transition-colors ${
                    selected ? "border-blue-700 bg-blue-50/60" : "border-zinc-200 bg-indigo-50/30 hover:bg-indigo-50/60"
                  }`}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-indigo-50 text-zinc-700">
                    <Icon className="size-4" />
                  </span>
                  <span>
                    <span className={`block text-sm font-bold ${selected ? "text-blue-900" : "text-zinc-900"}`}>{title}</span>
                    <span className="mt-1 block text-xs text-zinc-700">{description}</span>
                  </span>
                  {selected && <span className="absolute right-3 top-3 size-2 rounded-full bg-blue-700" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <StepHeading n={2}>Step 2: Date &amp; temporal range filters</StepHeading>
          <div className="mt-3 flex flex-wrap gap-2">
            {RANGES.map(({ key, label }) => (
              <button key={key} type="button" aria-pressed={range === key} onClick={() => pickRange(key)} className={chip(range === key)}>
                {label}
                {range === key && key !== "custom" ? " (Selected)" : ""}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: "Start Date", value: start, set: setStart },
              { label: "End Date", value: end, set: setEnd },
            ].map(({ label, value, set }) => (
              <label key={label} className="block">
                <span className="text-sm text-zinc-900">{label}</span>
                <input
                  type="date"
                  value={value}
                  onChange={(e) => {
                    set(e.target.value);
                    setRange("custom");
                    setNotice(null);
                  }}
                  className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <StepHeading n={3}>Step 3: Output format &amp; data granularity</StepHeading>
          <div role="radiogroup" aria-label="Output format" className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {FORMATS.map(({ key, title, note, icon: Icon }) => {
              const selected = format === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setFormat(key)}
                  className={`flex flex-col items-center gap-1 rounded-lg border px-3 py-4 text-center transition-colors ${
                    selected ? "border-blue-700 bg-blue-50/60" : "border-zinc-200 bg-indigo-50/30 hover:bg-indigo-50/60"
                  }`}
                >
                  <Icon className={`size-5 ${selected ? "text-blue-800" : "text-zinc-700"}`} />
                  <span className={`text-sm font-bold ${selected ? "text-blue-900" : "text-zinc-800"}`}>{title}</span>
                  <span className="text-xs text-zinc-500">{note}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-zinc-100 pt-4">
            <label className="flex items-center gap-3 text-sm text-zinc-900">
              <input type="checkbox" checked={includePod} onChange={(e) => setIncludePod(e.target.checked)} className="size-4 accent-blue-700" />
              Include photographic Proof of Delivery (POD) cloud links
            </label>
            <label className="flex items-center gap-3 text-sm text-zinc-900">
              <input type="checkbox" checked={maskPii} onChange={(e) => setMaskPii(e.target.checked)} className="size-4 accent-blue-700" />
              Mask sensitive customer PII (Compliance &amp; GDPR safe)
            </label>
          </div>
        </div>

        {notice && <p role="alert" className="mt-4 text-sm text-red-500">{notice}</p>}

        <button
          type="button"
          onClick={generate}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 py-4 text-sm font-bold text-white transition-colors hover:bg-blue-700"
        >
          <FileDown className="size-5" />
          Generate &amp; Download Report
        </button>
        <p className="mt-3 flex items-center justify-center gap-2 text-xs text-zinc-700">
          <Database className="size-4 text-emerald-600" />~{estimate.records.toLocaleString("en-GB")} records • Est. size: {estimate.size}
        </p>
      </div>
    </div>
  );
}
