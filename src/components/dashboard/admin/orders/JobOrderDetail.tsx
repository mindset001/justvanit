import Link from "next/link";
import { ArrowLeft, BadgeCheck, Ban, CalendarClock, CheckCircle2, CircleCheck, Lock, Mail, Phone, Star, Truck } from "lucide-react";
import type { AdminOrder } from "@/lib/adminOrders";
import type { JobStatus } from "@/lib/movingManagement";
import { ProgressStepper } from "../../track/ProgressStepper";
import {
  Card,
  CustomerCard,
  EliteServicesCard,
  EscrowBanner,
  InventoryCard,
  MediaGalleryCard,
  MoveInformationCard,
  PaymentBreakdownCard,
} from "../OrderCards";
import { PartnerAvatar } from "./OrdersOverview";

const STATUS_CHIP: Record<JobStatus, { label: string; className: string; icon: React.ComponentType<{ className?: string }> }> = {
  active: { label: "In Progress", className: "bg-blue-50 text-blue-600", icon: Truck },
  completed: { label: "Completed", className: "bg-emerald-50 text-emerald-600", icon: CheckCircle2 },
  cancelled: { label: "Cancelled", className: "bg-red-50 text-red-600", icon: Ban },
};

// An in-progress order sits at step 5 ("Job/Move Confirmed"); a cancelled one stopped there too.
const STEPPER_STEP: Record<JobStatus, number> = { active: 5, completed: 9, cancelled: 5 };

function PartnerCard({ partner }: { partner: AdminOrder["partner"] }) {
  return (
    <Card title="Moving Partners">
      <div className="mt-5 flex items-center gap-3">
        <PartnerAvatar partner={partner} className="size-12" />
        <div>
          <p className="flex flex-wrap items-center gap-2 text-lg font-semibold text-zinc-900">
            {partner.name}
            {partner.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-normal text-blue-700 ring-1 ring-blue-100">
                <BadgeCheck className="size-3.5 fill-blue-700 text-white" />
                Verified
              </span>
            )}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-1 text-sm text-zinc-800">
            {partner.rating}
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`size-4 ${i < Math.round(partner.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-300"}`}
              />
            ))}
            <span className="ml-1 text-xs">{partner.rating} Star rating</span>
          </p>
          {partner.fullyInsured && (
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] text-emerald-700 ring-1 ring-emerald-100">
              <CircleCheck className="size-3.5 fill-emerald-600 text-white" />
              Fully Insured
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex items-start gap-2">
          <Mail className="mt-0.5 size-4 shrink-0 text-zinc-500" />
          <div className="min-w-0">
            <p className="text-xs text-zinc-600">Contact Email</p>
            <p className="break-all text-sm font-semibold text-zinc-900">{partner.email}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Phone className="mt-0.5 size-4 shrink-0 text-zinc-500" />
          <div>
            <p className="text-xs text-zinc-600">Phone Number</p>
            <p className="text-sm font-semibold text-zinc-900">{partner.phone}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function JobOrderDetail({ order }: { order: AdminOrder }) {
  const { job, partner } = order;
  const chip = STATUS_CHIP[job.status];
  const ChipIcon = chip.icon;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/dashboard/orders"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-indigo-600"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
        <h1 className="text-lg font-bold text-zinc-900">Job Order Details</h1>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="rounded-lg border border-zinc-200 bg-white px-3 py-2">
            <p className="text-xs text-zinc-500">Tracking ID</p>
            <p className="text-base font-bold text-zinc-900">{job.trackingId}</p>
          </div>
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${chip.className}`}>
            <ChipIcon className="size-4" />
            {chip.label}
          </span>
          <span className="hidden h-10 border-l border-zinc-200 sm:block" />
          <div className="flex items-center gap-2">
            <CalendarClock className="size-5 text-zinc-500" />
            <div>
              <p className="text-xs text-zinc-500">Moving Date</p>
              <p className="text-sm font-semibold text-zinc-900">{job.date}</p>
            </div>
          </div>
          <span className="hidden h-10 border-l border-zinc-200 sm:block" />
          <div className="flex items-center gap-2">
            <Lock className="size-5 text-zinc-500" />
            <div>
              <p className="text-xs text-zinc-500">Escrow Status</p>
              <p className="text-sm font-semibold text-zinc-900">{order.escrowStatus}</p>
            </div>
          </div>
        </div>

        {job.status === "active" && (
          <button
            type="button"
            disabled
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white opacity-30"
          >
            <Truck className="size-4" />
            Reassign Mover
          </button>
        )}
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
        <ProgressStepper currentStep={STEPPER_STEP[job.status]} />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-6">
          <CustomerCard job={job} />
          <MoveInformationCard job={job} />
          <InventoryCard job={job} />
          <EliteServicesCard job={job} />
        </div>

        <div className="flex flex-col gap-6">
          <PaymentBreakdownCard payment={order.payment} quote={order.quote} />
          <PartnerCard partner={partner} />
          <EscrowBanner />
          <MediaGalleryCard job={job} gridClassName="grid-cols-3 sm:grid-cols-4" />
        </div>
      </div>
    </div>
  );
}
