import { CalendarCheck, CircleDollarSign } from "lucide-react";
import type { KycPartner } from "@/lib/kyc";

function Card({ title, icon: Icon, children }: { title: string; icon?: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-6 ring-1 ring-zinc-100">
      <h2 className="flex items-center gap-3 text-lg font-bold text-zinc-900">
        {Icon && (
          <span className="flex size-10 items-center justify-center rounded-full ring-1 ring-zinc-200 text-zinc-500">
            <Icon className="size-5" />
          </span>
        )}
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-sm text-zinc-400">{label}</p>
      <div className="mt-1 break-words text-sm font-medium text-zinc-900">{children}</div>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="rounded-lg bg-zinc-100 px-3 py-2 text-sm text-zinc-800">
          {item}
        </span>
      ))}
    </div>
  );
}

const DAY_STYLE = {
  primary: "bg-indigo-600 text-white",
  selected: "border border-indigo-600 text-indigo-600",
  off: "border border-zinc-100 text-zinc-300",
};

export function PartnerProfileCards({ partner }: { partner: KycPartner }) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <Card title="Company Information">
          <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            <Field label="Company Name">{partner.businessName}</Field>
            <Field label="Company House Reg No.">{partner.houseRegNo}</Field>
            <Field label="Company Address">{partner.address}</Field>
            <Field label="Phone Number">{partner.phone}</Field>
          </div>
        </Card>

        <Card title="Availability Settings" icon={CalendarCheck}>
          <p className="mt-6 font-semibold text-zinc-900">Availability</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {Object.entries(partner.availability).map(([day, state]) => (
              <span key={day} className={`rounded-full px-4 py-2 text-sm ${DAY_STYLE[state]}`}>
                {day}
              </span>
            ))}
          </div>

          <p className="mt-6 text-sm font-semibold text-zinc-900">Time Slots</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {partner.timeSlots.map((slot) => (
              <span key={slot} className="rounded-full bg-indigo-50 px-4 py-2 text-sm text-zinc-800">
                {slot}
              </span>
            ))}
          </div>
        </Card>
      </div>

      <div className="flex flex-col gap-6">
        <Card title="Operational Information">
          <div className="mt-5 flex flex-col gap-5">
            <Field label="Moving Services">
              <Chips items={partner.services} />
            </Field>
            <Field label="Operational Bound">
              <Chips items={partner.operationalBound} />
            </Field>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-[8rem_1fr]">
              <Field label="No. Of Fleet">{partner.fleetSize}</Field>
              <Field label="Vehicle Of Operation">
                <Chips items={partner.vehicles} />
              </Field>
            </div>
          </div>
        </Card>

        <Card title="Revenue Structure Settings" icon={CircleDollarSign}>
          <div className="mt-5 grid grid-cols-2 gap-6">
            <Field label="Base Hourly Rate (Inc. 2 Crew)">
              <span className="text-2xl font-bold">£ {partner.baseHourlyRate}</span>
            </Field>
            <Field label="Mileage Rate (Out of Area)">
              <span className="text-2xl font-bold">£ {partner.mileageRate}</span>
            </Field>
          </div>
        </Card>
      </div>
    </div>
  );
}
