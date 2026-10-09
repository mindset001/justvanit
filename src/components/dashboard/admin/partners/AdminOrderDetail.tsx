import Link from "next/link";
import { ArrowLeft, Ban, CalendarClock, CheckCircle2, Truck } from "lucide-react";
import type { JobStatus, ManagedJob } from "@/lib/movingManagement";
import { ProgressStepper } from "../../track/ProgressStepper";
import {
  CustomerCard,
  EliteServicesCard,
  EscrowBanner,
  InventoryCard,
  MediaGalleryCard,
  MoveInformationCard,
  PaymentBreakdownCard,
} from "../OrderCards";

const STATUS_CHIP: Record<JobStatus, { label: string; className: string; icon: React.ComponentType<{ className?: string }> }> = {
  active: { label: "Active Order", className: "bg-blue-50 text-blue-600", icon: Truck },
  completed: { label: "Completed", className: "bg-emerald-50 text-emerald-600", icon: CheckCircle2 },
  cancelled: { label: "Cancelled", className: "bg-red-50 text-red-500", icon: Ban },
};

// Step 7 ("Customer Confirmation") is where an active order sits; a completed order has passed every step.
const STEPPER_STEP: Partial<Record<JobStatus, number>> = { active: 7, completed: 9 };

export function AdminOrderDetail({ partnerId, job }: { partnerId: string; job: ManagedJob }) {
  const chip = STATUS_CHIP[job.status];
  const ChipIcon = chip.icon;
  const step = STEPPER_STEP[job.status];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link
          href={`/admin/dashboard/partners/${partnerId}?tab=orders`}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-indigo-600"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
        <h1 className="text-lg font-bold uppercase text-zinc-900">Moving Order Details</h1>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="rounded-lg border border-zinc-200 bg-white px-3 py-2">
          <p className="text-xs text-zinc-500">Tracking ID</p>
          <p className="text-base font-bold text-zinc-900">{job.trackingId}</p>
        </div>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ${chip.className}`}>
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
      </div>

      {step && (
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
          <ProgressStepper currentStep={step} />
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-6">
          <MoveInformationCard job={job} />
          <InventoryCard job={job} />
          <EliteServicesCard job={job} />
          <MediaGalleryCard job={job} gridClassName="grid-cols-3 sm:grid-cols-5" />
        </div>

        <div className="flex flex-col gap-6">
          <PaymentBreakdownCard payment={job.payment} />
          <EscrowBanner />
          <CustomerCard job={job} showReview />
        </div>
      </div>
    </div>
  );
}
