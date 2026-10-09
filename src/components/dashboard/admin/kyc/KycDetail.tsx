"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatLongDate, initialsOf, type KycPartner } from "@/lib/kyc";
import { DeclineOrderModal } from "../../partner/DeclineOrderModal";
import { SuccessModal } from "../../partner/SuccessModal";
import { KycStatusBadge } from "./KycStatusBadge";
import { PartnerProfileCards } from "../PartnerProfileCards";

type Modal = "approved" | "reason" | "denied" | null;

export function KycDetail({ partner }: { partner: KycPartner }) {
  const router = useRouter();
  const [modal, setModal] = useState<Modal>(null);
  const undecided = partner.status === "pending" || partner.status === "resubmitted";
  const backToList = () => router.push("/admin/dashboard/kyc");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/dashboard/kyc" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-indigo-600">
          <ArrowLeft className="size-4" />
          Back
        </Link>
        <h1 className="text-xl font-bold text-zinc-900">Moving Partners Information</h1>
      </div>

      <section className="rounded-3xl bg-white p-6 ring-1 ring-zinc-100">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-xl font-bold text-white">
              {initialsOf(partner.businessName)}
            </span>
            <div>
              <p className="text-2xl font-bold text-zinc-900">{partner.businessName}</p>
              <p className="mt-1 text-sm text-zinc-700">{partner.id}</p>
            </div>
          </div>

          {undecided ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setModal("reason")}
                className="rounded-full border border-red-400 px-7 py-3 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => setModal("approved")}
                className="rounded-full bg-green-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
              >
                Approve Partner
              </button>
            </div>
          ) : (
            <KycStatusBadge status={partner.status} />
          )}
        </div>

        <div className="mt-5">
          <p className="text-sm text-zinc-400">Date Joined</p>
          <p className="mt-1 text-sm font-medium text-zinc-900">{formatLongDate(partner.registeredAt)}</p>
        </div>
      </section>

      <PartnerProfileCards partner={partner} />

      {modal === "approved" && <SuccessModal title="KYC APPROVED !!!" onClose={backToList} />}
      {modal === "reason" && (
        <DeclineOrderModal title="KYC Declined" onClose={() => setModal(null)} onSubmit={() => setModal("denied")} />
      )}
      {modal === "denied" && <SuccessModal title="KYC DENIED !!!" onClose={backToList} />}
    </div>
  );
}
