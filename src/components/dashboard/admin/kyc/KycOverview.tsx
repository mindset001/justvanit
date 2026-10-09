"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, ChevronDown, Truck, User, UserX, Users } from "lucide-react";
import {
  KYC_PARTNERS,
  KYC_STATUS_LABEL,
  KYC_SUMMARY,
  formatShortDate,
  type KycPartner,
  type KycStatus,
} from "@/lib/kyc";
import { AdminStatCard, TrendNote } from "../AdminStatCard";
import { FilterMenu, Pagination, SearchInput, SortHeader, sortRows, usePagination, useSort } from "../TableControls";
import { KycStatusBadge } from "./KycStatusBadge";

type SortKey = "businessName" | "email" | "phone" | "houseRegNo" | "status" | "registeredAt";
type StatusFilter = KycStatus | "flagged" | "all";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "businessName", label: "Business Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone Number" },
  { key: "houseRegNo", label: "House Reg. No." },
  { key: "status", label: "Status" },
  { key: "registeredAt", label: "Reg. Date" },
];

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: KYC_STATUS_LABEL.pending },
  { value: "resubmitted", label: KYC_STATUS_LABEL.resubmitted },
  { value: "declined", label: KYC_STATUS_LABEL.declined },
  { value: "approved", label: KYC_STATUS_LABEL.approved },
  { value: "flagged", label: "Flagged" },
];

const sortValue = (p: KycPartner, key: SortKey) => (key === "status" ? KYC_STATUS_LABEL[p.status] : p[key]);

export function KycOverview() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("all");
  const { sort, toggle } = useSort<SortKey>();

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = KYC_PARTNERS.filter((p) => {
      if (filter === "flagged" ? !p.flagged : filter !== "all" && p.status !== filter) return false;
      if (!q) return true;
      return [p.businessName, p.id, p.email, p.phone, p.houseRegNo].some((v) => v.toLowerCase().includes(q));
    });
    return sortRows(filtered, sort, sortValue);
  }, [query, filter, sort]);

  const pager = usePagination(rows);

  const { total, pending, approved, rejected } = KYC_SUMMARY;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold text-zinc-900">Partner&apos;s Verification</p>
          <p className="mt-1 text-sm text-zinc-500">
            Here are the latest insight and overview from your customer interactions
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          <CalendarDays className="size-4 text-zinc-400" />
          All
          <ChevronDown className="size-4 text-zinc-400" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          label="Total Applications"
          icon={Users}
          value={String(total.count)}
          badge={total.change}
          footer={<TrendNote>{total.previous} Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Pending Review"
          icon={Truck}
          value={String(pending.count)}
          badge={pending.change}
          highlight="red"
          footer={<p className="text-[11px] text-zinc-500">{pending.resubmitted} Partners resubmitted document</p>}
        />
        <AdminStatCard
          label="Approved Partners"
          icon={User}
          iconClassName="text-emerald-600"
          value={String(approved.count)}
          badge={approved.change}
          badgeTone="green"
          footer={<TrendNote>{approved.previous} Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Rejected"
          icon={UserX}
          value={String(rejected.count)}
          footer={<p className="text-[11px] text-zinc-500">{rejected.flagged} Company house Reg. No. are flagged</p>}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xl font-bold text-zinc-900">Partners Information</p>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={query}
            onChange={(value) => {
              setQuery(value);
              pager.setPage(0);
            }}
          />
          <FilterMenu
            value={filter}
            options={FILTERS}
            onChange={(value) => {
              setFilter(value);
              pager.setPage(0);
            }}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-100">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100">
                {COLUMNS.map(({ key, label }, i) => (
                  <SortHeader key={key} label={label} sortKey={key} sort={sort} onSort={toggle} first={i === 0} />
                ))}
              </tr>
            </thead>
            <tbody>
              {pager.visible.length === 0 && (
                <tr>
                  <td colSpan={COLUMNS.length} className="py-12 text-center text-zinc-400">
                    No partners match your search.
                  </td>
                </tr>
              )}
              {pager.visible.map((p) => {
                const accent = p.flagged ? "border-l-red-700" : p.status === "resubmitted" ? "border-l-blue-600" : "border-l-transparent";
                return (
                  <tr
                    key={p.id}
                    onClick={() => router.push(`/admin/dashboard/kyc/${p.id}`)}
                    className="cursor-pointer border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50"
                  >
                    <td className={`border-l-4 py-4 pl-5 pr-4 ${accent}`}>
                      <Link
                        href={`/admin/dashboard/kyc/${p.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="font-medium text-zinc-900 hover:text-indigo-600"
                      >
                        {p.businessName}
                      </Link>
                      <p className="text-xs text-zinc-500">{p.id}</p>
                    </td>
                    <td className="py-4 pr-4 text-zinc-800">{p.email}</td>
                    <td className="whitespace-nowrap py-4 pr-4 text-zinc-800">{p.phone}</td>
                    <td className="py-4 pr-4 text-zinc-800">
                      {p.houseRegNo}
                      {p.flagged && (
                        <span className="mt-1 block w-fit rounded-full border border-red-300 bg-red-50 px-2 py-0.5 text-[11px] text-red-500">
                          Flagged
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-4">
                      <KycStatusBadge status={p.status} />
                    </td>
                    <td className="whitespace-nowrap py-4 pr-6 text-zinc-800">{formatShortDate(p.registeredAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination pager={pager} />
    </div>
  );
}
