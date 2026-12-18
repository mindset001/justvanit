"use client";

import { useEffect, useState } from "react";
import { Briefcase, CalendarDays, ChevronDown, Receipt, TrendingUp, Wallet } from "lucide-react";
import { StatCard } from "../StatCard";
import { EarningChart } from "../EarningChart";
import { TransactionsTable } from "./TransactionsTable";
import { FormError } from "@/components/ui/FormError";
import { usePartnerProfile } from "@/lib/auth/usePartnerProfile";
import { partnerEarningsApi, type EarningActivityPoint, type EarningsSummary } from "@/lib/api/partnerEarnings";
import { getErrorMessage } from "@/lib/api/errors";

const money = (value: number) => `£ ${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function EarningsPage({ companyName }: { companyName?: string }) {
  const profile = usePartnerProfile();
  const displayName = companyName ?? profile.name;

  const [summary, setSummary] = useState<EarningsSummary | null>(null);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [activity, setActivity] = useState<EarningActivityPoint[]>([]);
  const [activityError, setActivityError] = useState<string | null>(null);

  const fetchSummary = () =>
    partnerEarningsApi.getSummary().then(setSummary).catch((err) => setSummaryError(getErrorMessage(err)));

  const fetchActivity = () =>
    partnerEarningsApi
      .getActivity(new Date().getFullYear())
      .then(setActivity)
      .catch((err) => setActivityError(getErrorMessage(err)));

  useEffect(() => {
    fetchSummary();
    fetchActivity();
  }, []);

  const retrySummary = () => {
    setSummaryError(null);
    fetchSummary();
  };

  const retryActivity = () => {
    setActivityError(null);
    fetchActivity();
  };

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

      {summaryError && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FormError message={`Couldn't load earnings summary. ${summaryError}`} />
          <button
            type="button"
            onClick={retrySummary}
            className="shrink-0 self-start rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:self-auto"
          >
            Retry
          </button>
        </div>
      )}

      {summary && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Earnings"
            value={money(summary.totalEarnings)}
            change=""
            changeLabel=""
            icon={Wallet}
            hasData={false}
          />
          <StatCard
            label="Total Actual Charges"
            value={money(summary.totalActualCharges)}
            change=""
            changeLabel=""
            icon={Receipt}
            hasData={false}
          />
          <StatCard
            label="Completed Jobs"
            value={String(summary.completedJobs)}
            change=""
            changeLabel=""
            icon={Briefcase}
            hasData={false}
          />
          <StatCard
            label="Average Job Value"
            value={money(summary.averageJobValue)}
            change=""
            changeLabel=""
            icon={TrendingUp}
            hasData={false}
          />
        </div>
      )}

      {activityError && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FormError message={`Couldn't load earning activity. ${activityError}`} />
          <button
            type="button"
            onClick={retryActivity}
            className="shrink-0 self-start rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:self-auto"
          >
            Retry
          </button>
        </div>
      )}

      <EarningChart data={activity} hasData={activity.length > 0} />

      <TransactionsTable />
    </div>
  );
}
