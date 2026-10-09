import { CalendarDays, ChevronDown } from "lucide-react";
import { MONTHLY_JOBS_MONTHS as MONTHS } from "@/lib/adminReportMonths";

const Y_TICKS = [100, 80, 60, 40, 20, 0];

// Per month: [active, completed, cancelled]
export const MONTHLY_JOBS: [number, number, number][] = [
  [70, 43, 17], [18, 50, 4], [33, 36, 0], [20, 82, 0], [42, 16, 55], [11, 16, 3],
  [78, 53, 22], [15, 38, 52], [58, 96, 0], [52, 96, 16], [94, 54, 3], [33, 36, 0],
];

const SERIES = [
  { label: "Active Order", bar: "bg-blue-500", dot: "bg-blue-500" },
  { label: "Completed", bar: "bg-green-600", dot: "bg-green-600" },
  { label: "Cancelled", bar: "bg-red-500", dot: "bg-red-500" },
];

export function MonthlyJobsChart({ actions }: { actions?: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-3">
          <span className="border-b-2 border-zinc-900 pb-1 text-sm font-semibold text-zinc-900">Bar</span>
          <span className="hidden flex-1 border-b border-zinc-200 sm:block" />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
          >
            <CalendarDays className="size-4 text-zinc-400" />
            Filter Date
            <ChevronDown className="size-4 text-zinc-400" />
          </button>
          {actions}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <div className="flex h-56 flex-col justify-between text-xs text-zinc-500">
          {Y_TICKS.map((tick) => (
            <span key={tick} className="-my-1.5 text-right leading-none">
              {tick}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="relative h-56">
            {Y_TICKS.map((tick, i) => (
              <div
                key={tick}
                className="absolute inset-x-0 border-t border-dashed border-zinc-200"
                style={{ top: `${(i / (Y_TICKS.length - 1)) * 100}%` }}
              />
            ))}
            <div className="absolute inset-0 flex">
              {MONTHLY_JOBS.map((values, i) => (
                <div key={MONTHS[i]} className="flex flex-1 items-end justify-center gap-0.5 border-l border-dashed border-zinc-200">
                  {values.map((value, j) => (
                    <div
                      key={SERIES[j].label}
                      title={`${SERIES[j].label}: ${value}`}
                      className={`w-1.5 rounded-t-[1px] sm:w-2.5 ${SERIES[j].bar}`}
                      style={{ height: `${value}%` }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 flex">
            {MONTHS.map((m) => (
              <span key={m} className="flex-1 text-center text-[10px] text-zinc-500 sm:text-xs">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-zinc-600">
        {SERIES.map(({ label, dot }) => (
          <span key={label} className="flex items-center gap-2">
            <span className={`size-2 rounded-[2px] ${dot}`} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
