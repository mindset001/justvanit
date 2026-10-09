"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Banknote, CalendarDays, ChevronDown, Truck, Users } from "lucide-react";
import { ADMIN_CUSTOMERS, CUSTOMER_SUMMARY, customerName, type AdminCustomer } from "@/lib/adminCustomers";
import { formatMoney } from "@/lib/adminPartners";
import { formatShortDate } from "@/lib/kyc";
import { AdminStatCard, TrendNote } from "../AdminStatCard";
import { DemandServices } from "../DemandServices";
import { MonthlyJobsChart } from "../MonthlyJobsChart";
import { FilterMenu, Pagination, SearchInput, SortHeader, sortRows, usePagination, useSort } from "../TableControls";

type SortKey = "name" | "email" | "totalOutlays" | "totalOrders" | "joinedAt";
type OrderFilter = "all" | "new" | "repeat";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "name", label: "Customer Name" },
  { key: "email", label: "Email" },
  { key: "totalOutlays", label: "Total Outlays" },
  { key: "totalOrders", label: "Total Order" },
  { key: "joinedAt", label: "Date Joined" },
];

const FILTERS: { value: OrderFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New (1 order)" },
  { value: "repeat", label: "Repeat (2+ orders)" },
];

const sortValue = (c: AdminCustomer, key: SortKey) => (key === "name" ? customerName(c) : c[key]);

export function CustomersOverview() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<OrderFilter>("all");
  const { sort, toggle } = useSort<SortKey>();

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = ADMIN_CUSTOMERS.filter((c) => {
      if (filter === "new" && c.totalOrders !== 1) return false;
      if (filter === "repeat" && c.totalOrders < 2) return false;
      return !q || [customerName(c), c.id, c.email].some((v) => v.toLowerCase().includes(q));
    });
    return sortRows(filtered, sort, sortValue);
  }, [query, filter, sort]);

  const pager = usePagination(rows);
  const { customers, outlays, jobOrders } = CUSTOMER_SUMMARY;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold text-zinc-900">Customer Management</p>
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AdminStatCard
          label="All Customer"
          icon={Users}
          value={String(customers.count)}
          badge={customers.change}
          footer={<TrendNote>{customers.previous} Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Total Outlays"
          icon={Banknote}
          value={formatMoney(outlays.amount).replace("£", "£ ")}
          badge={outlays.change}
          badgeTone="green"
          footer={<TrendNote>£{outlays.higherBy} higher Last Month</TrendNote>}
        />
        <AdminStatCard label="Total Job Order" icon={Truck} value={String(jobOrders.count)} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_22rem]">
        <MonthlyJobsChart />
        <DemandServices />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xl font-bold text-zinc-900">Customer Information</p>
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
          <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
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
                    No customers match your search.
                  </td>
                </tr>
              )}
              {pager.visible.map((c) => {
                const href = `/admin/dashboard/customers/${c.id}`;
                return (
                  <tr
                    key={c.id}
                    onClick={() => router.push(href)}
                    className="cursor-pointer border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50"
                  >
                    <td className="py-4 pl-6 pr-4">
                      <Link
                        href={href}
                        onClick={(e) => e.stopPropagation()}
                        className="font-medium text-zinc-900 hover:text-indigo-600"
                      >
                        {customerName(c)}
                      </Link>
                      <p className="text-xs text-zinc-500">{c.id}</p>
                    </td>
                    <td className="py-4 pr-4 text-zinc-800">{c.email}</td>
                    <td className="whitespace-nowrap py-4 pr-4 text-zinc-800">£ {c.totalOutlays.toLocaleString("en-GB")}</td>
                    <td className="py-4 pr-4 text-zinc-800">{c.totalOrders}</td>
                    <td className="whitespace-nowrap py-4 pr-6 text-zinc-800">{formatShortDate(c.joinedAt)}</td>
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
