"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Search, Truck } from "lucide-react";
import { partnerJobsApi, type JobStatus, type ManagedJobSummary } from "@/lib/api/partnerJobs";
import { getErrorMessage } from "@/lib/api/errors";
import { FormError } from "@/components/ui/FormError";
import { JobListCard } from "./JobListCard";
import { StatCard } from "../StatCard";
import { usePartnerProfile } from "@/lib/auth/usePartnerProfile";

const TABS: { key: JobStatus; label: string }[] = [
  { key: "active", label: "Active Jobs" },
  { key: "completed", label: "Completed Jobs" },
  { key: "cancelled", label: "Declined & Cancel Jobs" },
];

const PAGE_SIZE = 10;

export function MovingManagementList({ companyName }: { companyName?: string }) {
  const profile = usePartnerProfile();
  const displayName = companyName ?? profile.name;

  const [tab, setTab] = useState<JobStatus>("active");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [jobs, setJobs] = useState<ManagedJobSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = () =>
    partnerJobsApi
      .getJobs()
      .then(setJobs)
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));

  useEffect(() => {
    fetchJobs();
  }, []);

  const retry = () => {
    setLoading(true);
    setError(null);
    fetchJobs();
  };

  const counts = useMemo(
    () => ({
      active: jobs.filter((j) => j.status === "active").length,
      completed: jobs.filter((j) => j.status === "completed").length,
      cancelled: jobs.filter((j) => j.status === "cancelled").length,
    }),
    [jobs]
  );

  const isSearching = query.trim().length > 0;

  const results = useMemo(() => {
    const base = jobs.filter((j) => j.status === tab);
    if (!isSearching) return base;
    const q = query.trim().toLowerCase();
    return base.filter(
      (j) =>
        j.trackingId.toLowerCase().includes(q) ||
        j.from.toLowerCase().includes(q) ||
        j.to.toLowerCase().includes(q)
    );
  }, [jobs, tab, query, isSearching]);

  const pageResetKey = `${tab}|${query}`;
  const [lastPageResetKey, setLastPageResetKey] = useState(pageResetKey);
  if (pageResetKey !== lastPageResetKey) {
    setLastPageResetKey(pageResetKey);
    setPage(0);
  }

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const pagedResults = isSearching ? results : results.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-bold text-zinc-900">Hello, {displayName}</p>
          <p className="mt-1 text-sm text-zinc-500">
            Manage &amp; keep track of all activity regarding your moving job here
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

      {error && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FormError message={`Couldn't load jobs. ${error}`} />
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
        <StatCard label="Total Jobs" value={String(jobs.length)} change="" changeLabel="" icon={Truck} hasData={false} />
        <StatCard
          label="Completed Jobs"
          value={String(counts.completed)}
          change=""
          changeLabel=""
          icon={Truck}
          hasData={false}
        />
        <StatCard label="Active Jobs" value={String(counts.active)} change="" changeLabel="" icon={Truck} hasData={false} />
        <StatCard
          label="Declined & Cancel Jobs"
          value={String(counts.cancelled)}
          change=""
          changeLabel=""
          icon={Truck}
          hasData={false}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full bg-zinc-100 p-1">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                tab === key ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search Here..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-56 rounded-full border border-zinc-200 py-2.5 pl-4 pr-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
          <Search className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
        </div>
      </div>

      {isSearching && (
        <p className="-mt-2 text-sm text-zinc-500">
          Search Results: <span className="font-semibold text-zinc-900">{results.length} Found</span>
        </p>
      )}

      <div className="flex flex-col gap-4">
        {loading ? (
          <p className="rounded-2xl bg-white p-8 text-center text-sm text-zinc-400 ring-1 ring-zinc-100">
            Loading jobs…
          </p>
        ) : pagedResults.length ? (
          pagedResults.map((job) => <JobListCard key={job.id} job={job} />)
        ) : (
          <p className="rounded-2xl bg-white p-8 text-center text-sm text-zinc-400 ring-1 ring-zinc-100">
            No jobs found.
          </p>
        )}
      </div>

      {!isSearching && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm text-zinc-500">
            Rows per page
            <span className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-zinc-700">
              {PAGE_SIZE}
              <ChevronDown className="size-3.5 text-zinc-400" />
            </span>
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-500 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="size-4" />
              Previous
            </button>
            <button
              type="button"
              disabled={page >= pageCount - 1}
              onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-500 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
