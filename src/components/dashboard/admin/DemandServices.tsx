export type DemandService = { label: string; percent: number; color: string; amount?: number };

const SERVICES: DemandService[] = [];

export function DemandServices({
  services = SERVICES,
  action,
}: {
  services?: DemandService[];
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xl font-bold text-zinc-900">Demand Moving Services</p>
        {action}
      </div>
      <p className="mt-1 text-sm text-zinc-500">Breakdown of job orders by demands</p>

      <div className="mt-5 flex flex-col gap-5">
        {services.length === 0 && <p className="text-sm text-zinc-400">No data available yet.</p>}
        {services.map(({ label, percent, color, amount }) => (
          <div key={label}>
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="font-medium text-zinc-800">{label}</span>
              <span className="flex items-center gap-3 text-zinc-400">
                {percent}%
                {amount !== undefined && (
                  <span className="flex items-center gap-2 font-medium text-zinc-900">
                    <span className="size-2.5 rounded-full bg-blue-600" />£{amount.toLocaleString("en-GB")}
                  </span>
                )}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={label}
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-zinc-100"
            >
              <div className={`h-full rounded-full ${color}`} style={{ width: `${percent}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
