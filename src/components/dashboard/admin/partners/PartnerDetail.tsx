"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, EllipsisVertical, HandCoins, Star, Truck, User, Users } from "lucide-react";
import type { ManagedPartner, PartnerAccountStatus, PartnerTab } from "@/lib/adminPartners";
import { formatLongDate, initialsOf } from "@/lib/kyc";
import { DeclineOrderModal } from "../../partner/DeclineOrderModal";
import { SuccessModal } from "../../partner/SuccessModal";
import { AdminStatCard, TrendNote } from "../AdminStatCard";
import { PartnerProfileCards } from "../PartnerProfileCards";
import { PillTabs } from "../PillTabs";
import { FilterMenu, SearchInput } from "../TableControls";
import { DeactivateConfirmModal } from "./DeactivateConfirmModal";
import { ComplaintHistoryTab, OrderHistoryTab, PaymentHistoryTab } from "./PartnerTabs";

type Modal = "confirm" | "reason" | "deactivated" | "activated" | null;

const TABS: { key: PartnerTab; label: string }[] = [
  { key: "details", label: "Partners Details" },
  { key: "orders", label: "Order History" },
  { key: "payments", label: "Payment History" },
  { key: "complaints", label: "Complaint History" },
];

const FILTER_OPTIONS: Record<Exclude<PartnerTab, "details">, { value: string; label: string }[]> = {
  orders: [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
  ],
  payments: [
    { value: "all", label: "All" },
    { value: "Successful", label: "Successful" },
    { value: "Failed", label: "Failed" },
  ],
  complaints: [
    { value: "all", label: "All" },
    { value: "Active", label: "Active" },
    { value: "Resolved", label: "Resolved" },
  ],
};

export function AccountBadge({ status }: { status: PartnerAccountStatus }) {
  return status === "active" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-600">
      <CheckCircle2 className="size-3.5" />
      Active
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-500">
      <User className="size-3.5" />
      Deactivated
    </span>
  );
}

const earningsFooter = (
  <TrendNote vs={false}>
    <span className="font-semibold text-emerald-500">+15%</span> Vs Last Week
  </TrendNote>
);

export function PartnerDetail({ partner, initialTab = "details" }: { partner: ManagedPartner; initialTab?: PartnerTab }) {
  const { profile } = partner;
  const [status, setStatus] = useState(partner.accountStatus);
  const [modal, setModal] = useState<Modal>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState(initialTab);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const selectTab = (next: PartnerTab) => {
    setTab(next);
    setQuery("");
    setFilter("all");
  };

  const activate = () => {
    setMenuOpen(false);
    setStatus("active");
    setModal("activated");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/admin/dashboard/partners" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-indigo-600">
            <ArrowLeft className="size-4" />
            Back
          </Link>
          <h1 className="text-xl font-bold text-zinc-900">Partners Details</h1>
        </div>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            aria-label="Account actions"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex size-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
          >
            <EllipsisVertical className="size-4" />
          </button>
          {menuOpen && (
            <div role="menu" className="absolute right-0 z-20 mt-2 w-48 overflow-hidden rounded-2xl bg-white py-2 shadow-2xl shadow-black/15 ring-1 ring-zinc-100">
              {status === "active" ? (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setModal("confirm");
                  }}
                  className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                >
                  Deactivate Account
                </button>
              ) : (
                <button
                  type="button"
                  role="menuitem"
                  onClick={activate}
                  className="block w-full px-4 py-2 text-left text-sm text-emerald-700 hover:bg-emerald-50"
                >
                  Activate Account
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <section className="grid grid-cols-1 gap-6 rounded-3xl bg-white p-6 ring-1 ring-zinc-100 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <div className="flex items-center gap-4">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-xl font-bold text-white">
              {initialsOf(profile.businessName)}
            </span>
            <div>
              <p className="text-2xl font-bold text-zinc-900">{profile.businessName}</p>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-zinc-700">
                {profile.id}
                <AccountBadge status={status} />
              </p>
            </div>
          </div>
          <div className="mt-5">
            <p className="text-sm text-zinc-400">Date Joined</p>
            <p className="mt-1 text-sm font-medium text-zinc-900">{formatLongDate(profile.registeredAt)}</p>
          </div>
        </div>

        <AdminStatCard
          label="Ratings"
          icon={Star}
          value="4.5"
          sparkline
          footer={
            <p className="flex items-center gap-1 text-[11px] text-zinc-500">
              <span className="font-semibold text-emerald-600">↑ No. 15</span> Ranking
            </p>
          }
        />
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard label="Total Jobs" icon={Users} value="300" badge="12.5%" footer={<TrendNote>250 Last Month</TrendNote>} />
        <AdminStatCard
          label="Completed Jobs"
          icon={Truck}
          iconClassName="text-emerald-600"
          value="300"
          badge="12.5%"
          badgeTone="green"
          footer={<TrendNote>2 Last Month</TrendNote>}
        />
        <AdminStatCard
          label="Active Jobs"
          icon={Truck}
          value="8"
          badge="12.5%"
          badgeTone="blue"
          highlight="indigo"
          footer={<p className="text-[11px] text-zinc-500">5 New Order - Pending Acceptance</p>}
        />
        <AdminStatCard label="Declined & Cancel Jobs" icon={Truck} value="0" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard label="All Earnings" icon={HandCoins} value="£42,961.93" sparkline footer={earningsFooter} />
        <AdminStatCard label="Total Net Earning" icon={HandCoins} value="£42,961.93" sparkline footer={earningsFooter} />
        <AdminStatCard label="Net Payout" icon={HandCoins} value="£40,000.00" sparkline footer={earningsFooter} />
        <AdminStatCard label="Escrow Held" icon={HandCoins} value="£2,960.00" sparkline footer={earningsFooter} />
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

      {tab === "details" && <PartnerProfileCards partner={profile} />}
      {tab === "orders" && <OrderHistoryTab partnerId={profile.id} query={query} filter={filter} />}
      {tab === "payments" && <PaymentHistoryTab query={query} filter={filter} />}
      {tab === "complaints" && <ComplaintHistoryTab query={query} filter={filter} />}

      {modal === "confirm" && <DeactivateConfirmModal onClose={() => setModal(null)} onConfirm={() => setModal("reason")} />}
      {modal === "reason" && (
        <DeclineOrderModal
          title="Account Deactivation"
          onClose={() => setModal(null)}
          onSubmit={() => {
            setStatus("suspended");
            setModal("deactivated");
          }}
        />
      )}
      {modal === "deactivated" && <SuccessModal title="Account Deactivated !!!" onClose={() => setModal(null)} />}
      {modal === "activated" && (
        <SuccessModal
          title="Account Activated !!!"
          description="This account has been activated, a mail would be sent to the company to notify them."
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
