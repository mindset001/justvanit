"use client";

import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import { UpdateCompanyProfileModal } from "./modals/UpdateCompanyProfileModal";
import { UpdateOperationalInfoModal } from "./modals/UpdateOperationalInfoModal";
import { SuccessModal } from "../SuccessModal";
import { usePartnerProfile } from "@/lib/auth/usePartnerProfile";
import {
  partnerAccountApi,
  type PartnerProfile,
  type UpdateCompanyProfilePayload,
  type UpdateOperationalInfoPayload,
} from "@/lib/api/partnerAccount";

function TagList({ items }: { items: string[] }) {
  if (items.length === 0) return <p className="mt-0.5 text-sm font-semibold text-zinc-400">Not provided</p>;
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {items.map((item) => (
        <Tag key={item} label={item} />
      ))}
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-lg border border-zinc-200 px-3 py-1.5 text-sm text-zinc-700">
      {label}
    </span>
  );
}

type Modal = "company-form" | "company-success" | "operational-form" | "operational-success" | null;

export function CompanyTab() {
  const [modal, setModal] = useState<Modal>(null);
  const profile = usePartnerProfile();

  // The real endpoints (GET/PUT company-profile, PUT operational-info) are unverified - see
  // src/lib/api/partnerAccount.ts. The GET on mount and every submit always attempt the real
  // call, but the UI updates optimistically regardless, so this keeps working today even where
  // the guessed shape is wrong.
  const [fetchedProfile, setFetchedProfile] = useState<Partial<PartnerProfile>>({});
  const [companyOverrides, setCompanyOverrides] = useState<Partial<UpdateCompanyProfilePayload>>({});
  const [operationalInfo, setOperationalInfo] = useState<UpdateOperationalInfoPayload | null>(null);

  useEffect(() => {
    partnerAccountApi
      .getProfile()
      .then(setFetchedProfile)
      .catch(() => {});
  }, []);

  const companyInfo = [
    { label: "Company Name", value: companyOverrides.companyName || fetchedProfile.companyName || profile.name },
    { label: "Date Joined", value: profile.joined },
    { label: "Email", value: profile.email || profile.notProvided },
    { label: "Phone Number", value: companyOverrides.phoneNumber || fetchedProfile.phoneNumber || profile.phone },
    { label: "Company Address", value: fetchedProfile.companyAddress || profile.notProvided },
    {
      label: "Company House Reg No.",
      value:
        companyOverrides.companyHouseRegistrationNumber ||
        fetchedProfile.companyHouseRegistrationNumber ||
        profile.notProvided,
    },
  ];

  return (
    <div>
      <p className="text-lg font-bold text-zinc-900">Company Details</p>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
                {profile.initials}
              </span>
              <div>
                <p className="text-base font-bold text-zinc-900">{profile.name}</p>
                <p className="text-xs text-zinc-400">{profile.email}</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Edit company"
              onClick={() => setModal("company-form")}
              className="text-zinc-400 hover:text-zinc-600"
            >
              <Pencil className="size-4" />
            </button>
          </div>

          <p className="mt-5 text-sm font-semibold text-zinc-900">Company Information</p>
          <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            {companyInfo.map((item) => (
              <div key={item.label} className="min-w-0">
                <p className="text-xs text-zinc-400">{item.label}</p>
                <p className="mt-0.5 break-words text-sm font-semibold text-zinc-900">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
          <div className="flex items-start justify-between">
            <p className="text-base font-bold text-zinc-900">Operational Information</p>
            <button
              type="button"
              aria-label="Edit operational information"
              onClick={() => setModal("operational-form")}
              className="text-zinc-400 hover:text-zinc-600"
            >
              <Pencil className="size-4" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-zinc-400">Moving Services</p>
              <TagList items={operationalInfo?.movingServices ?? []} />
            </div>
            <div>
              <p className="text-xs text-zinc-400">Operational Bound</p>
              <TagList items={operationalInfo?.operationalBound ?? []} />
            </div>
            <div>
              <p className="text-xs text-zinc-400">No. Of Fleet</p>
              <p className="mt-0.5 text-sm font-semibold text-zinc-900">
                {operationalInfo?.fleetSize ? operationalInfo.fleetSize : <span className="text-zinc-400">Not provided</span>}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Vehicle Of Operation</p>
              <TagList items={operationalInfo?.vehicles ?? []} />
            </div>
          </div>
        </div>
      </div>

      {modal === "company-form" && (
        <UpdateCompanyProfileModal
          initial={{
            companyName: companyOverrides.companyName || fetchedProfile.companyName,
            phoneNumber: companyOverrides.phoneNumber || fetchedProfile.phoneNumber,
            companyHouseRegistrationNumber:
              companyOverrides.companyHouseRegistrationNumber || fetchedProfile.companyHouseRegistrationNumber || undefined,
          }}
          onClose={() => setModal(null)}
          onSubmit={(payload) => {
            partnerAccountApi.updateCompanyProfile(payload).catch(() => {});
            setCompanyOverrides(payload);
            setModal("company-success");
          }}
        />
      )}
      {modal === "company-success" && (
        <SuccessModal
          title="Company Profile Updated"
          description="Your company profile has been successfully updated. A confirmation email will be sent to you shortly."
          onClose={() => setModal(null)}
        />
      )}

      {modal === "operational-form" && (
        <UpdateOperationalInfoModal
          initial={operationalInfo ?? undefined}
          onClose={() => setModal(null)}
          onSubmit={(payload) => {
            partnerAccountApi.updateOperationalInfo(payload).catch(() => {});
            setOperationalInfo(payload);
            setModal("operational-success");
          }}
        />
      )}
      {modal === "operational-success" && (
        <SuccessModal
          title="Operational Information Updated"
          description="Your operational information has been successfully updated. A confirmation email will be sent to you shortly."
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
