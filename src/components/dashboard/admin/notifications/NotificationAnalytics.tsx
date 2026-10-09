"use client";

import { useState } from "react";
import { MailCheck, MailOpen, MousePointerClick, Send } from "lucide-react";
import { ANALYTICS } from "@/lib/adminNotifications";
import { AdminStatCard, TrendNote } from "../AdminStatCard";

const CHART_W = 1000;
const CHART_H = 220;
const MAX = 10000;
const TICKS = [10000, 8000, 6000, 4000, 2000, 0];

function EngagementChart() {
  const { months, delivered, opened } = ANALYTICS.trend;
  const [active, setActive] = useState(5);

  const point = (value: number, i: number) => ({
    x: (i / (months.length - 1)) * CHART_W,
    y: CHART_H - (value / MAX) * CHART_H,
  });
  const line = (series: number[]) => series.map((v, i) => `${i === 0 ? "M" : "L"}${point(v, i).x},${point(v, i).y}`).join(" ");
  const at = point(delivered[active], active);

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-zinc-900">Engagement Trend</h2>
        <div className="flex items-center gap-5 text-sm text-zinc-800">
          <span className="flex items-center gap-2">
            <span className="size-3.5 rounded-full bg-teal-300" />
            Delivered Messages
          </span>
          <span className="flex items-center gap-2">
            <span className="size-3.5 rounded-full bg-blue-600" />
            Opened Messages
          </span>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <div className="flex h-56 flex-col justify-between text-xs font-medium text-zinc-900">
          {TICKS.map((t) => (
            <span key={t} className="-my-1.5 leading-none">
              {t.toLocaleString("en-GB")}
            </span>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} preserveAspectRatio="none" className="h-56 w-full overflow-visible" role="img" aria-label="Engagement trend by month">
            {TICKS.map((_, i) => (
              <line key={i} x1={0} x2={CHART_W} y1={(i / (TICKS.length - 1)) * CHART_H} y2={(i / (TICKS.length - 1)) * CHART_H} stroke="#e4e4e7" strokeWidth={1} vectorEffect="non-scaling-stroke" />
            ))}
            <path d={line(delivered)} fill="none" stroke="#5eead4" strokeWidth={2} vectorEffect="non-scaling-stroke" />
            <path d={line(opened)} fill="none" stroke="#2563eb" strokeWidth={2} vectorEffect="non-scaling-stroke" />
            <line x1={at.x} x2={at.x} y1={0} y2={CHART_H} stroke="#71717a" strokeWidth={1} strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
            {months.map((m, i) => (
              <rect
                key={m}
                x={point(0, i).x - CHART_W / months.length / 2}
                y={0}
                width={CHART_W / months.length}
                height={CHART_H}
                fill="transparent"
                onMouseEnter={() => setActive(i)}
              />
            ))}
          </svg>
          <span
            className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500 ring-2 ring-white"
            style={{ left: `${(at.x / CHART_W) * 100}%`, top: `${(at.y / CHART_H) * 100}%` }}
          />
          <div
            className="pointer-events-none absolute -translate-x-full -translate-y-1/2 rounded-lg bg-black px-3 py-2 text-white"
            style={{ left: `calc(${(at.x / CHART_W) * 100}% - 14px)`, top: `${(at.y / CHART_H) * 100}%` }}
          >
            <p className="whitespace-nowrap text-[11px]">{months[active]} 15, 2026</p>
            <p className="whitespace-nowrap text-xs font-semibold">
              {delivered[active].toLocaleString("en-GB")} Delivered · {opened[active].toLocaleString("en-GB")} Opened
            </p>
          </div>
          <div className="mt-2 flex text-xs font-medium text-zinc-900">
            {months.map((m) => (
              <span key={m} className="flex-1 text-center">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ChannelDonut() {
  const R = 70;
  const C = 2 * Math.PI * R;
  const segments = ANALYTICS.channels.map((channel, i) => ({
    ...channel,
    length: (channel.percent / 100) * C,
    start: (ANALYTICS.channels.slice(0, i).reduce((sum, c) => sum + c.percent, 0) / 100) * C,
  }));

  return (
    <section className="rounded-2xl border border-indigo-300 bg-indigo-50/60 p-6 shadow-sm">
      <h2 className="text-lg font-bold text-zinc-900">Channel Distribution</h2>
      <div className="relative mx-auto mt-6 size-44">
        <svg viewBox="0 0 180 180" className="size-full -rotate-90" role="img" aria-label="Messages by channel">
          {segments.map(({ label, color, length, start }) => (
            <circle
              key={label}
              cx={90}
              cy={90}
              r={R}
              fill="none"
              stroke={color}
              strokeWidth={22}
              strokeDasharray={`${length} ${C - length}`}
              strokeDashoffset={-start}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-xl font-bold text-zinc-900">{ANALYTICS.totalDelivered}</p>
          <p className="text-xs text-zinc-600">Total</p>
        </div>
      </div>
      <ul className="mt-6 flex flex-col gap-3">
        {ANALYTICS.channels.map(({ label, percent, color }) => (
          <li key={label} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-zinc-700">
              <span className="size-3 rounded-full" style={{ backgroundColor: color }} />
              {label}
            </span>
            <span className="font-semibold text-zinc-900">{percent}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function NotificationAnalytics() {
  const { totalSent, deliveryRate, openRate, engagementRate } = ANALYTICS;
  const change = (value: string) => <span className={`font-semibold ${value.startsWith("-") ? "text-red-500" : "text-emerald-500"}`}>{value}</span>;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard label="Total Sent" icon={Send} value={totalSent.value} footer={<TrendNote vs={false}>{change(totalSent.change)} Vs Last Week</TrendNote>} />
        <AdminStatCard label="Delivery Rate" icon={MailCheck} value={deliveryRate.value} footer={<TrendNote vs={false}>{change(deliveryRate.change)} Vs Last Week</TrendNote>} />
        <AdminStatCard label="Open Rate" icon={MailOpen} value={openRate.value} footer={<TrendNote vs={false} down>{change(openRate.change)} Vs Last Week</TrendNote>} />
        <AdminStatCard label="Engagement Rate" icon={MousePointerClick} value={engagementRate.value} footer={<TrendNote vs={false}>{change(engagementRate.change)} Vs Last Week</TrendNote>} />
      </div>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_20rem]">
        <EngagementChart />
        <ChannelDonut />
      </div>
    </div>
  );
}
