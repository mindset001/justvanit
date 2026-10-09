"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthContext";
import { formatLongDate, initialsOf } from "@/lib/kyc";
import { SuccessModal } from "../../partner/SuccessModal";
import { ProfileModal, type AdminProfile } from "./ProfileModal";

const NOT_PROVIDED = "Not provided";

export function AccountTab() {
  const { user } = useAuth();
  const [override, setOverride] = useState<AdminProfile | null>(null);
  const [modal, setModal] = useState<"form" | "success" | null>(null);

  // The API has no profile-update endpoint yet, so edits live in this page's state only.
  const [fallbackFirst, ...restName] = (user?.fullName ?? "").split(/\s+/);
  const fromUser: AdminProfile = {
    firstName: user?.firstName || fallbackFirst || "",
    lastName: user?.lastName || restName.join(" "),
    email: user?.email ?? "",
    phone: user?.phoneNumber ?? "",
    photoUrl: null,
  };
  const profile = override ?? fromUser;
  const fullName = `${profile.firstName} ${profile.lastName}`.trim();

  const fields = [
    { label: "First Name", value: profile.firstName },
    { label: "Last Name", value: profile.lastName },
    { label: "Email Address", value: profile.email },
    { label: "Phone Number", value: profile.phone },
  ];

  return (
    <div>
      <p className="text-lg font-bold text-zinc-900">Personal Profile</p>

      <section className="mt-4 max-w-2xl rounded-2xl bg-white p-6 ring-1 ring-zinc-200">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-4">
            {profile.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photoUrl} alt="" className="size-14 rounded-xl object-cover" />
            ) : (
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-lg font-bold text-white">
                {initialsOf(fullName || profile.email) || "?"}
              </span>
            )}
            <div>
              <p className="text-lg font-bold text-zinc-900">{fullName || NOT_PROVIDED}</p>
              <p className="text-sm text-zinc-500">
                {user?.createAt ? `Joined ${formatLongDate(user.createAt.slice(0, 10))}` : "Administrator"}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Edit personal profile"
            onClick={() => setModal("form")}
            className="text-zinc-400 hover:text-zinc-600"
          >
            <Pencil className="size-4" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
          {fields.map(({ label, value }) => (
            <div key={label} className="min-w-0">
              <p className="text-sm text-zinc-400">{label}</p>
              <p className="mt-1 break-words text-sm font-medium text-zinc-900">{value || NOT_PROVIDED}</p>
            </div>
          ))}
        </div>
      </section>

      {modal === "form" && (
        <ProfileModal
          profile={profile}
          onClose={() => setModal(null)}
          onSubmit={(next) => {
            setOverride(next);
            setModal("success");
          }}
        />
      )}
      {modal === "success" && <SuccessModal title="Profile Updated !" onClose={() => setModal(null)} />}
    </div>
  );
}
