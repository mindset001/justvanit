"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, HandCoins, Truck, Users } from "lucide-react";
import { customerName, type AdminCustomer, type CustomerTab } from "@/lib/adminCustomers";
import { formatLongDate, initialsOf } from "@/lib/kyc";
import { AdminStatCard, TrendNote } from "../AdminStatCard";
import { PillTabs } from "../PillTabs";
import { FilterMenu, SearchInput } from "../TableControls";
import { AccountBadge } from "../partners/PartnerDetail";
import { ComplaintHistoryTab } from "../partners/PartnerTabs";
import { CUSTOMER_JOBS, CustomerOrderHistory } from "./CustomerOrderHistory";

const TABS: { key: CustomerTab; label: string }[] = [
  { key: "details", label: "Customer Details" },
  { key: "orders", label: "Order History" },
  { key: "complaints", label: "Complaint History" },
];

const FILTER_OPTIONS: Record<Exclude<CustomerTab, "details">, { value: string; label: string }[]> = {
  orders: [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
  ],
  complaints: [
    { value: "all", label: "All" },
    { value: "Active", label: "Active" },
    { value: "Resolved", label: "Resolved" },
  ],
};

export function CustomerDetail({ customer, initialTab = "details" }: { customer: AdminCustomer; initialTab?: CustomerTab }) {
  const [tab, setTab] = useState(initialTab);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const selectTab = (next: CustomerTab) => {
    setTab(next);
    setQuery("");
    setFilter("all");
  };

  const count = (status: string) => CUSTOMER_JOBS.filter((j) => j.status === status).length;
  const activeJob = CUSTOMER_JOBS.find((j) => j.status === "active");

  const info = [
    { label: "First Name", value: customer.firstName },
    { label: "Last Name", value: customer.lastName },
    { label: "Email Address", value: customer.email },
    { label: "Phone Number", value: customer.phone },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/dashboard/customers" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-indigo-600">
          <ArrowLeft className="size-4" />
          Back
        </Link>
        <h1 className="text-xl font-bold text-zinc-900">Customer&apos;s Details</h1>
      </div>

      <section className="grid grid-cols-1 gap-6 rounded-3xl bg-white p-6 ring-1 ring-zinc-100 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <div className="flex items-center gap-4">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-xl font-bold text-white">
              {initialsOf(customerName(customer))}
            </span>
            <div>
              <p className="text-2xl font-bold text-zinc-900">{customerName(customer)}</p>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-zinc-700">
                {customer.id}
                <AccountBadge status={customer.status} />
              </p>
            </div>
          </div>
          <div className="mt-5">
            <p className="text-sm text-zinc-400">Date Joined</p>
            <p className="mt-1 text-sm font-medium text-zinc-900">{formatLongDate(customer.joinedAt)}</p>
          </div>
        </div>

        <AdminStatCard
          label="All Outlays"
          icon={HandCoins}
          value={`£ ${customer.totalOutlays.toLocaleString("en-GB", { minimumFractionDigits: 2 })}`}
          sparkline
        />
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          label="Total Job Order"
          icon={Users}
          value={String(CUSTOMER_JOBS.length)}
          badge="12.5%"
          footer={<TrendNote>250 Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Completed Jobs"
          icon={Truck}
          iconClassName="text-emerald-600"
          value={String(count("completed"))}
          badge="100% Satisfaction"
          badgeTone="green"
        />
        <AdminStatCard
          label="Active Jobs"
          icon={Truck}
          value={String(count("active"))}
          badge="75%"
          badgeTone="blue"
          highlight="indigo"
          footer={activeJob && <p className="text-[11px] text-zinc-500">{activeJob.date} - Moving Date</p>}
        />
        <AdminStatCard label="Declined & Cancel Jobs" icon={Truck} value={String(count("cancelled"))} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <PillTabs tabs={TABS} value={tab} onChange={selectTab} />

        {tab !== "details" && (
          <div className="flex flex-wrap items-center gap-3">
            <SearchInput value={query} onChange={setQuery} />
            <FilterMenu value={filter} onChange={setFilter} options={FILTER_OPTIONS[tab]} />
          </div>
        )}
      </div>

      {tab === "details" && (
        <section className="max-w-xl rounded-3xl bg-white p-6 ring-1 ring-zinc-100">
          <h2 className="text-lg font-bold text-zinc-900">Customer Information</h2>
          <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            {info.map(({ label, value }) => (
              <div key={label} className="min-w-0">
                <p className="text-sm text-zinc-400">{label}</p>
                <p className="mt-1 break-words text-sm font-medium text-zinc-900">{value}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {tab === "orders" && <CustomerOrderHistory query={query} filter={filter} />}
      {tab === "complaints" && <ComplaintHistoryTab query={query} filter={filter} />}
    </div>
  );
}
