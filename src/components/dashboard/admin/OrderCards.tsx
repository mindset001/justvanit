import Image from "next/image";
import {
  Clock,
  Film,
  Locate,
  Mail,
  MapPin,
  Package,
  Phone,
  PlayCircle,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { jobNetPayout, type ManagedJob } from "@/lib/movingManagement";
import { formatMoney } from "@/lib/adminPartners";

// Presentational cards shared by the admin order detail pages.

export function Card({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
      <h2 className="flex items-center gap-2 text-lg font-bold text-zinc-900">
        {Icon && <Icon className="size-5 text-zinc-500" />}
        {title}
      </h2>
      {children}
    </section>
  );
}

export function MoveInformationCard({ job }: { job: ManagedJob }) {
  return (
    <Card title="Move Information" icon={Truck}>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-2.5 text-sm">
          <Locate className="mt-0.5 size-4 shrink-0 text-zinc-500" />
          <div>
            <p className="text-xs text-zinc-600">Moving From</p>
            <p className="font-semibold text-zinc-900">{job.from.split(" - ")[0]}</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5 text-sm">
          <MapPin className="mt-0.5 size-4 shrink-0 text-zinc-500" />
          <div>
            <p className="text-xs text-zinc-600">Moving To</p>
            <p className="font-semibold text-zinc-900">{job.to.split(" - ")[0]}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 border-b border-zinc-100 pb-5 sm:grid-cols-3">
        <div>
          <p className="text-xs text-zinc-600">Property Type</p>
          <p className="mt-0.5 text-sm font-semibold text-zinc-900">{job.propertyType}</p>
        </div>
        <div>
          <p className="text-xs text-zinc-600">Floor Level</p>
          <p className="mt-0.5 text-sm font-semibold text-zinc-900">{job.floorLevel}</p>
        </div>
        <div>
          <p className="text-xs text-zinc-600">Logistics</p>
          <p className="mt-0.5 text-sm text-zinc-900">
            Elevator : <span className="font-semibold">{job.elevator ? "Yes" : "No"}</span>
          </p>
          <p className="text-sm text-zinc-900">
            Parking : <span className="font-semibold">{job.parking ? "Provided" : "Not Provided"}</span>
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-indigo-200 bg-indigo-50/60 p-4">
          <p className="text-sm text-zinc-600">Moving Date</p>
          <p className="mt-1 text-base font-semibold text-zinc-900">{job.date}</p>
        </div>
        <div className="rounded-lg border border-indigo-200 bg-indigo-50/60 p-4">
          <p className="text-sm text-zinc-600">Time Window</p>
          <p className="mt-1 flex items-center gap-1.5 text-base font-semibold text-zinc-900">
            <Clock className="size-4 text-zinc-500" />
            {job.timeWindow}
          </p>
        </div>
      </div>
    </Card>
  );
}

export function InventoryCard({ job }: { job: ManagedJob }) {
  return (
    <Card title="Inventory Overview">
      <div className="mt-5 flex flex-wrap gap-2">
        {job.inventory.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm text-zinc-800"
          >
            <Package className="size-4 text-zinc-500" />
            {item.label}
          </span>
        ))}
      </div>
    </Card>
  );
}

export function EliteServicesCard({ job }: { job: ManagedJob }) {
  return (
    <Card title="Elite Services & Special Handling">
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        {[...job.eliteServices, job.specialHandling].map((service) => (
          <span key={service} className="inline-flex items-center gap-1.5 text-sm text-zinc-800">
            <ShieldCheck className="size-4 text-zinc-500" />
            {service}
          </span>
        ))}
      </div>
    </Card>
  );
}

export function MediaGalleryCard({ job, gridClassName }: { job: ManagedJob; gridClassName: string }) {
  return (
    <Card title="Media Gallery">
      <div className={`mt-5 grid gap-3 ${gridClassName}`}>
        {Array.from({ length: job.mediaCount - 1 }).map((_, i) => (
          <div key={i} className="flex aspect-square items-center justify-center rounded-xl bg-zinc-100">
            <Film className="size-4 text-zinc-300" />
          </div>
        ))}
        <div className="flex aspect-square items-center justify-center rounded-xl bg-zinc-300">
          <PlayCircle className="size-7 text-zinc-600" />
        </div>
      </div>
    </Card>
  );
}

export function EscrowBanner() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-purple-500 p-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
          <ShieldCheck className="size-5" />
        </span>
        <div>
          <p className="text-lg font-bold text-white">Escrow Protection</p>
          <p className="mt-1 text-sm leading-relaxed text-white/85">
            Your Funds are held securely in escrow until the job is successfully completed and verified. Rest easy.
          </p>
        </div>
      </div>
    </div>
  );
}

const signed = (n: number | null) => (n === null ? "Nil" : `-${formatMoney(n)}`);

export function PaymentBreakdownCard({
  payment,
  quote,
}: {
  payment: ManagedJob["payment"];
  quote?: { estimated: number; resubmitted: number };
}) {
  const net = jobNetPayout(payment);
  const rows: { label: string; value: string; red?: boolean }[] = [
    ...(quote
      ? [
          { label: "Estimated Amount", value: formatMoney(quote.estimated) },
          { label: "Resubmitted Quote Amount", value: formatMoney(quote.resubmitted) },
        ]
      : []),
    { label: "Gross Quoted Amount", value: formatMoney(payment.grossQuotedAmount) },
    { label: "Platform Fee (12%)", value: signed(payment.platformFee), red: true },
    { label: "Insurance Premium", value: signed(payment.insurancePremium) },
    { label: "VAT", value: signed(payment.vat) },
  ];

  return (
    <Card title="Payment Breakdown">
      <div className="mt-5 flex flex-col gap-3 text-sm">
        {rows.map(({ label, value, red }) => (
          <div key={label} className={`flex items-center justify-between ${red ? "text-red-600" : ""}`}>
            <span className={red ? "" : "text-zinc-600"}>{label}</span>
            <span className={`font-semibold ${red ? "" : "text-zinc-900"}`}>{value}</span>
          </div>
        ))}
        <div className="mt-2 flex items-center justify-between border-t border-zinc-100 pt-4">
          <span className="font-semibold text-navy-900">Net Payout</span>
          <span className="text-3xl font-bold text-navy-900">{net === null ? "Nil" : formatMoney(net)}</span>
        </div>
      </div>
    </Card>
  );
}

export function CustomerCard({ job, showReview = false }: { job: ManagedJob; showReview?: boolean }) {
  const review = showReview ? job.review : undefined;

  return (
    <Card title={review ? "Moving Customer Details & Rating" : "Moving Customer Details"}>
      <div className="mt-4 flex items-center gap-3">
        <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-zinc-100">
          <Image src={job.customerPhotoUrl} alt={job.customerName} fill sizes="40px" className="object-cover" />
        </span>
        <p className="text-base font-semibold text-zinc-900">{job.customerName}</p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex items-start gap-2">
          <Mail className="mt-0.5 size-4 shrink-0 text-zinc-500" />
          <div className="min-w-0">
            <p className="text-xs text-zinc-600">Contact Email</p>
            <p className="break-all text-sm font-semibold text-zinc-900">{job.customerEmail ?? "Not provided"}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Phone className="mt-0.5 size-4 shrink-0 text-zinc-500" />
          <div>
            <p className="text-xs text-zinc-600">Phone Number</p>
            <p className="text-sm font-semibold text-zinc-900">{job.customerPhone ?? "Not provided"}</p>
          </div>
        </div>
      </div>

      {review && (
        <div className="mt-4 rounded-xl p-4 shadow-sm ring-1 ring-zinc-100">
          <p className="text-xs leading-relaxed text-zinc-700">{review.text}</p>
          <div className="mt-3 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`size-4 ${i < Math.round(review.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-300"}`}
              />
            ))}
            <span className="ml-2 text-xs text-zinc-600">{review.rating} rating</span>
          </div>
        </div>
      )}

      <div className="mt-5 flex items-center justify-end gap-3">
        <button
          type="button"
          className="rounded-full border border-zinc-300 px-6 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
        >
          Send Email
        </button>
        <button
          type="button"
          className="rounded-full bg-blue-600 px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Call
        </button>
      </div>
    </Card>
  );
}
