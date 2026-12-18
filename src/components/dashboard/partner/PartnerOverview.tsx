"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, ChevronDown, Loader2, Sparkles, Truck, Wallet } from "lucide-react";
import { SetupBanner } from "./SetupBanner";
import { StatCard } from "./StatCard";
import { EarningChart } from "./EarningChart";
import { JobRequestCard } from "./JobRequestCard";
import { RecentActivity } from "./RecentActivity";
import { usePartnerProfile } from "@/lib/auth/usePartnerProfile";
import { partnerEarningsApi, type EarningActivityPoint, type EarningsSummary } from "@/lib/api/partnerEarnings";
import { partnerReviewsApi, type ReviewsSummary } from "@/lib/api/partnerReviews";
import { partnerRequestsApi, type MovingRequest } from "@/lib/api/partnerRequests";
import { partnerJobsApi, type ManagedJobSummary } from "@/lib/api/partnerJobs";
import { getErrorMessage } from "@/lib/api/errors";
import { FormError } from "@/components/ui/FormError";

const money = (value: number) =>
  `£ ${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function PartnerOverview({ companyName }: { companyName?: string }) {
  const profile = usePartnerProfile();
  const displayName = companyName ?? profile.name;

  const [earnings, setEarnings] = useState<EarningsSummary | null>(null);
  const [reviews, setReviews] = useState<ReviewsSummary | null>(null);
  const [requests, setRequests] = useState<MovingRequest[]>([]);
  const [jobs, setJobs] = useState<ManagedJobSummary[]>([]);
  const [activity, setActivity] = useState<EarningActivityPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const fetchAll = () => {
    Promise.all([
      partnerEarningsApi.getSummary(),
      partnerReviewsApi.getSummary(),
      partnerRequestsApi.getRequests(),
      partnerJobsApi.getJobs(),
      partnerEarningsApi.getActivity(new Date().getFullYear()),
    ])
      .then(([earningsSummary, reviewsSummary, requestList, jobList, activityPoints]) => {
        setEarnings(earningsSummary);
        setReviews(reviewsSummary);
        setRequests(requestList);
        setJobs(jobList);
        setActivity(activityPoints);
      })
      .catch((err) => setLoadError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const retry = () => {
    setLoading(true);
    setLoadError(null);
    fetchAll();
  };

  const activeJobs = useMemo(() => jobs.filter((j) => j.status === "active").length, [jobs]);
  const showSetupBanner = !loading && !loadError && jobs.length === 0 && requests.length === 0;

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

      {showSetupBanner && <SetupBanner name={profile.firstName} />}

      {loadError && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FormError message={`Couldn't load your overview. ${loadError}`} />
          <button
            type="button"
            onClick={retry}
            className="shrink-0 self-start rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:self-auto"
          >
            Retry
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="All Earnings"
          value={earnings ? money(earnings.totalEarnings) : "£ 0.00"}
          change=""
          changeLabel=""
          icon={Wallet}
          hasData={false}
        />
        <StatCard
          label="Total Jobs"
          value={String(jobs.length)}
          change=""
          changeLabel=""
          icon={Truck}
          hasData={false}
        />
        <StatCard
          label="Active Jobs"
          value={String(activeJobs)}
          change=""
          changeLabel=""
          icon={Truck}
          hasData={false}
        />
        <StatCard
          label="Ratings"
          value={reviews ? reviews.averageRating.toFixed(1) : "0.0"}
          change=""
          changeLabel=""
          icon={Sparkles}
          hasData={false}
        />
      </div>

      <EarningChart data={activity} hasData={activity.length > 0} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-zinc-900">Job Request</p>
            <Link
              href="/partner/dashboard/requests"
              className="text-sm font-medium text-zinc-400 hover:text-zinc-600"
            >
              View All
            </Link>
          </div>
          <div className="mt-4 flex flex-col gap-4">
            {loading ? (
              <div className="flex items-center gap-2 rounded-2xl bg-white p-8 text-sm text-zinc-500 ring-1 ring-zinc-100">
                <Loader2 className="size-4 animate-spin" />
                Loading requests…
              </div>
            ) : requests.length ? (
              requests.slice(0, 3).map((request) => (
                <JobRequestCard
                  key={request.id}
                  job={{
                    trackingId: request.trackingId,
                    date: request.date,
                    from: request.from,
                    to: request.to,
                    price: money(request.quotedPrice ?? request.estimatedPrice),
                  }}
                />
              ))
            ) : (
              <p className="rounded-2xl bg-white p-8 text-center text-sm text-zinc-400 ring-1 ring-zinc-100">
                No requests found.
              </p>
            )}
          </div>
        </div>

        <RecentActivity />
      </div>
    </div>
  );
}
