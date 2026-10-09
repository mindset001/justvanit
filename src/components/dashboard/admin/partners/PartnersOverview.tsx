"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Banknote, CalendarDays, ChevronDown, Truck, UserX, Users } from "lucide-react";
import { MANAGED_PARTNERS, PARTNERS_SUMMARY, formatMoney, type ManagedPartner, type PartnerAccountStatus } from "@/lib/adminPartners";
import { formatShortDate } from "@/lib/kyc";
import { AdminStatCard, TrendNote } from "../AdminStatCard";
import { FilterMenu, Pagination, SearchInput, SortHeader, sortRows, usePagination, useSort } from "../TableControls";

type SortKey = "businessName" | "email" | "totalEarnings" | "houseRegNo" | "status" | "registeredAt";
type StatusFilter = PartnerAccountStatus | "all";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "businessName", label: "Business Name" },
  { key: "email", label: "Email" },
  { key: "totalEarnings", label: "Total Earnings" },
  { key: "houseRegNo", label: "House Reg. No." },
  { key: "status", label: "Status" },
  { key: "registeredAt", label: "Reg. Date" },
];

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "suspended", label: "Suspended" },
];

const sortValue = (p: ManagedPartner, key: SortKey) => {
  switch (key) {
    case "businessName": return p.profile.businessName;
    case "email": return p.profile.email;
    case "totalEarnings": return p.totalEarnings;
    case "houseRegNo": return p.profile.houseRegNo;
    case "status": return p.accountStatus;
    case "registeredAt": return p.profile.registeredAt;
  }
};

export function PartnerStatusBadge({ status }: { status: PartnerAccountStatus }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ${
        status === "active" ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
      }`}
    >
      {status === "active" ? "Active" : "Suspended"}
    </span>
  );
}

export function PartnersOverview() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("all");
  const { sort, toggle } = useSort<SortKey>();

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = MANAGED_PARTNERS.filter(({ profile, accountStatus }) => {
      if (filter !== "all" && accountStatus !== filter) return false;
      if (!q) return true;
      return [profile.businessName, profile.id, profile.email, profile.houseRegNo].some((v) => v.toLowerCase().includes(q));
    });
    return sortRows(filtered, sort, sortValue);
  }, [query, filter, sort]);

  const pager = usePagination(rows);
  const { total, active, earnings, suspended } = PARTNERS_SUMMARY;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold text-zinc-900">Partner&apos;s Management</p>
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
          label="Total Moving Partners"
          icon={Users}
          value={String(total.count)}
          badge={total.change}
          footer={<TrendNote>{total.previous} Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Active Partners"
          icon={Truck}
          value={String(active.count)}
          badge={active.change}
          badgeTone="blue"
          highlight="indigo"
          footer={<p className="text-[11px] text-zinc-500">{active.resubmitted} Partners resubmitted document</p>}
        />
        <AdminStatCard
          label="Total Earning"
          icon={Banknote}
          value={formatMoney(earnings.amount).replace("£", "£ ")}
          badge={earnings.change}
          badgeTone="green"
          footer={<TrendNote>£{earnings.higherBy} higher Last Month</TrendNote>}
        />
        <AdminStatCard label="Suspended Partners" icon={UserX} value={String(suspended.count)} />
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
              {pager.visible.map(({ profile, totalEarnings, accountStatus }) => {
                const href = `/admin/dashboard/partners/${profile.id}`;
                return (
                  <tr
                    key={profile.id}
                    onClick={() => router.push(href)}
                    className="cursor-pointer border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50"
                  >
                    <td
                      className={`border-l-4 py-4 pl-5 pr-4 ${
                        accountStatus === "suspended" ? "border-l-red-700" : "border-l-transparent"
                      }`}
                    >
                      <Link
                        href={href}
                        onClick={(e) => e.stopPropagation()}
                        className="font-medium text-zinc-900 hover:text-indigo-600"
                      >
                        {profile.businessName}
                      </Link>
                      <p className="text-xs text-zinc-500">{profile.id}</p>
                    </td>
                    <td className="py-4 pr-4 text-zinc-800">{profile.email}</td>
                    <td className="whitespace-nowrap py-4 pr-4 text-zinc-800">£ {totalEarnings.toLocaleString("en-GB")}</td>
                    <td className="py-4 pr-4 text-zinc-800">{profile.houseRegNo}</td>
                    <td className="py-4 pr-4">
                      <PartnerStatusBadge status={accountStatus} />
                    </td>
                    <td className="whitespace-nowrap py-4 pr-6 text-zinc-800">{formatShortDate(profile.registeredAt)}</td>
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
