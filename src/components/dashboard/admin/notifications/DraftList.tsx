"use client";

import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { dayLabel, type Draft } from "@/lib/adminNotifications";

export function DraftList({ drafts, onSend }: { drafts: Draft[]; onSend: (id: string) => void }) {
  const days = [...new Set(drafts.map((d) => d.daysAgo))].sort((a, b) => a - b);

  if (drafts.length === 0) return <p className="py-12 text-center text-sm text-zinc-400">No drafts saved.</p>;

  return (
    <div className="flex flex-col gap-4">
      {days.map((daysAgo) => (
        <section key={daysAgo} className="flex flex-col gap-3">
          <h2 className="w-fit rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900">
            {dayLabel(daysAgo)}
          </h2>
          {drafts
            .filter((d) => d.daysAgo === daysAgo)
            .map((draft) => (
              <article key={draft.id} className="flex gap-4 rounded-xl bg-indigo-50/40 p-4 shadow-sm ring-1 ring-zinc-100">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                  <Megaphone className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-zinc-900">{draft.header}</h3>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-zinc-700">{draft.description}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                    <Link
                      href={`/admin/dashboard/notifications/drafts/${draft.id}`}
                      className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-800 transition-colors hover:bg-zinc-50"
                    >
                      Edit Draft
                    </Link>
                    <button
                      type="button"
                      onClick={() => onSend(draft.id)}
                      className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      Send Now
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                </div>
                <time className="shrink-0 text-xs text-zinc-500">{draft.time}</time>
              </article>
            ))}
        </section>
      ))}
    </div>
  );
}
