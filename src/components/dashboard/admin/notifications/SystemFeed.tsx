"use client";

import { useMemo, useState } from "react";
import { Banknote, Hash, Server, UserPlus } from "lucide-react";
import { FEED_EVENTS, SEVERITY_LABEL, dayLabel, type FeedEvent, type Severity } from "@/lib/adminNotifications";

type Filter = "all" | Severity;

const FILTERS: { value: Filter; label: string; dot: string }[] = [
  { value: "all", label: "All Events", dot: "bg-green-600" },
  { value: "critical", label: "Critical", dot: "bg-red-600" },
  { value: "high", label: "Warning", dot: "bg-amber-500" },
];

const STYLE: Record<Severity, { chip: string; icon: string; Icon: React.ComponentType<{ className?: string }> }> = {
  critical: { chip: "bg-red-50 text-red-600 ring-red-100", icon: "bg-red-50 text-red-600", Icon: Server },
  high: { chip: "bg-amber-50 text-amber-600 ring-amber-100", icon: "bg-amber-50 text-amber-600", Icon: Banknote },
  info: { chip: "bg-blue-50 text-blue-600 ring-blue-100", icon: "bg-blue-50 text-blue-600", Icon: UserPlus },
};

function EventCard({ event }: { event: FeedEvent }) {
  const { chip, icon, Icon } = STYLE[event.severity];
  return (
    <article
      className={`flex gap-4 rounded-xl bg-indigo-50/40 p-4 shadow-sm ring-1 ring-zinc-100 ${
        event.severity === "critical" ? "border-l-4 border-l-red-600" : ""
      }`}
    >
      <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${icon}`}>
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-sm font-medium text-zinc-900">{event.title}</h3>
          <span className={`rounded px-2 py-0.5 text-[10px] font-bold tracking-wide ring-1 ${chip}`}>
            {SEVERITY_LABEL[event.severity]}
          </span>
        </div>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-zinc-700">{event.description}</p>
        {(event.reference || event.source) && (
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-700">
            {event.reference && (
              <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-1.5 ring-1 ring-indigo-100">
                <Hash className="size-3" />
                {event.reference}
              </span>
            )}
            {event.source && (
              <span className="inline-flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-slate-600 text-[9px] font-semibold text-white">
                  {event.source.initials}
                </span>
                {event.source.name}
              </span>
            )}
          </div>
        )}
      </div>
      <time className="shrink-0 text-xs text-zinc-500">{event.time}</time>
    </article>
  );
}

export function SystemFeed() {
  const [filter, setFilter] = useState<Filter>("all");

  const groups = useMemo(() => {
    const events = FEED_EVENTS.filter((e) => filter === "all" || e.severity === filter);
    const days = [...new Set(events.map((e) => e.daysAgo))].sort((a, b) => a - b);
    return days.map((daysAgo) => ({ daysAgo, events: events.filter((e) => e.daysAgo === daysAgo) }));
  }, [filter]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-end gap-3">
        {FILTERS.map(({ value, label, dot }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={`inline-flex items-center gap-2 rounded-lg border bg-white px-5 py-3 text-xs text-zinc-800 shadow-sm transition-colors hover:bg-zinc-50 ${
              filter === value ? "border-indigo-500 ring-1 ring-indigo-200" : "border-zinc-200"
            }`}
          >
            <span className={`size-2.5 rounded-full ${dot}`} />
            {label}
          </button>
        ))}
      </div>

      {groups.length === 0 && <p className="py-12 text-center text-sm text-zinc-400">No events to show.</p>}
      {groups.map(({ daysAgo, events }) => (
        <section key={daysAgo} className="flex flex-col gap-3">
          <h2 className="w-fit rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900">
            {dayLabel(daysAgo)}
          </h2>
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </section>
      ))}
    </div>
  );
}
