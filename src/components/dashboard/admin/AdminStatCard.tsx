import { ArrowDown, ArrowUp } from "lucide-react";

type Tone = "red" | "green" | "blue";

const BADGE_TONE: Record<Tone, string> = {
  red: "bg-red-50 text-red-500 ring-red-200",
  green: "bg-emerald-50 text-emerald-600 ring-emerald-200",
  blue: "bg-indigo-50 text-indigo-500 ring-indigo-200",
};

const HIGHLIGHT: Record<"red" | "indigo", string> = {
  red: "ring-red-300 shadow-lg shadow-red-100",
  indigo: "ring-indigo-300 shadow-lg shadow-indigo-100",
};

export function TrendNote({
  children,
  vs = true,
  down = false,
}: {
  children: React.ReactNode;
  vs?: boolean;
  down?: boolean;
}) {
  return (
    <p className="flex items-center gap-1 text-[11px] text-zinc-500">
      {down ? <ArrowDown className="size-3.5 text-red-500" /> : <ArrowUp className="size-3.5 text-emerald-500" />}
      {vs && <span className="font-semibold text-zinc-700">vs</span>}
      {children}
    </p>
  );
}

function AreaSparkline() {
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-10 w-24 min-w-0 flex-1" aria-hidden="true">
      <defs>
        <linearGradient id="admin-spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,34 L8,30 L16,36 L24,24 L32,32 L40,14 L50,6 L58,20 L66,10 L76,26 L86,12 L100,22 L100,40 L0,40 Z"
        fill="url(#admin-spark)"
      />
      <path
        d="M0,34 L8,30 L16,36 L24,24 L32,32 L40,14 L50,6 L58,20 L66,10 L76,26 L86,12 L100,22"
        fill="none"
        stroke="#34d399"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AdminStatCard({
  label,
  icon: Icon,
  iconClassName = "text-zinc-500",
  value,
  badge,
  badgeTone = "red",
  footer,
  highlight,
  sparkline = false,
  action,
  extraValue,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  iconClassName?: string;
  value: string;
  badge?: string;
  badgeTone?: Tone;
  footer?: React.ReactNode;
  highlight?: "red" | "indigo";
  sparkline?: boolean;
  // With an action the icon moves to the left of the label and the action sits on the right.
  action?: React.ReactNode;
  // A second figure shown beside the value, split by a divider.
  extraValue?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-zinc-100/60 p-2 ring-1 ${highlight ? `bg-white ${HIGHLIGHT[highlight]}` : "ring-zinc-100"}`}
    >
      {action ? (
        <div className="flex items-center justify-between gap-2 px-2 pb-2 pt-1">
          <p className="flex min-w-0 items-center gap-2 text-sm font-medium text-zinc-800">
            <Icon className={`size-4.5 shrink-0 ${iconClassName}`} />
            <span className="truncate">{label}</span>
          </p>
          {action}
        </div>
      ) : (
        <div className="flex items-center justify-between px-2 pb-2 pt-1">
          <p className="text-sm font-medium text-zinc-800">{label}</p>
          <Icon className={`size-4.5 ${iconClassName}`} />
        </div>
      )}
      <div className="rounded-xl bg-white p-3 ring-1 ring-zinc-100">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          {extraValue ? (
            <div className="grid w-full grid-cols-2">
              <p className="text-2xl font-bold text-zinc-900">{value}</p>
              <p className="border-l border-zinc-200 pl-4 text-2xl font-bold text-zinc-900">{extraValue}</p>
            </div>
          ) : (
            <p className="whitespace-nowrap text-2xl font-bold text-zinc-900">{value}</p>
          )}
          {sparkline && <AreaSparkline />}
          {badge && (
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${BADGE_TONE[badgeTone]}`}>
              {badge}
            </span>
          )}
        </div>
        {footer && <div className="mt-2">{footer}</div>}
      </div>
    </div>
  );
}
