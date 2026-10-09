"use client";

import Image from "next/image";
import { CalendarDays, ChevronDown, Filter, Lightbulb, Star } from "lucide-react";
import { PERFORMANCE_METRICS, REVIEWS, TOP_HIGHLIGHTS } from "@/lib/reviews";
import { usePartnerProfile } from "@/lib/auth/usePartnerProfile";

export function ReviewsPage({ companyName }: { companyName?: string }) {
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.7fr_2fr]">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-100">
          <div className="flex items-center justify-between">
            <p className="text-sm text-zinc-500">Overall Ratings</p>
            <Star className="size-4 text-zinc-400" />
          </div>
          <p className="mt-3 text-3xl font-bold text-zinc-900">4.5</p>
          <p className="mt-1.5 text-xs text-zinc-500">
            <span className="font-semibold text-emerald-500">↑ No. 15</span> Ranking · Based on 1,237 reviews
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-100">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-500">
              <Star className="size-4.5" />
            </span>
            <div>
              <p className="text-base font-bold text-zinc-900">Performance Metrics</p>
              <p className="text-sm text-zinc-500">
                Your performance metric are measured by customer rating &amp; feedback and other
                activities on the platform
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PERFORMANCE_METRICS.map((metric) => (
              <div key={metric.label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-500">{metric.label}</span>
                  <span className="font-semibold text-zinc-900">{metric.score}/5</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                  <div
                    className="h-full rounded-full bg-indigo-600"
                    style={{ width: `${(metric.score / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-500 p-6">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
              <Star className="size-4.5" />
            </span>
            <div>
              <p className="text-base font-bold text-white">Top Highlights</p>
              <p className="text-sm text-white/80">
                Customers frequently use these terms to describe your service quality this month.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {TOP_HIGHLIGHTS.map((tag) => (
              <span key={tag} className="rounded-full bg-white/15 px-4 py-1.5 text-sm text-white">
                &ldquo;{tag}&rdquo;
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-navy-900 p-6">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-amber-400">
              <Lightbulb className="size-4.5" />
            </span>
            <div>
              <p className="text-base font-bold text-white">Growth Tip</p>
              <p className="mt-1 text-sm leading-relaxed text-white/70">
                Your &quot;Response Time&quot; to inquiries has dropped by 12% lately. Promptness
                often leads to 5-star ratings.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-2xl font-bold text-zinc-900">Customer Reviews</p>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          <Filter className="size-4 text-zinc-400" />
          Filter
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {REVIEWS.map((review, i) => (
          <div key={i} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-100">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-zinc-100">
                  <Image src={review.customerPhotoUrl} alt={review.customerName} fill sizes="36px" className="object-cover" />
                </span>
                <p className="text-sm font-semibold text-zinc-900">{review.customerName}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={`size-4 ${j < Math.round(review.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-200"}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-zinc-500">{review.rating} rating</span>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">{review.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
