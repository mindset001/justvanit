"use client";

import { useRef, useState } from "react";
import { ChevronDown, ImagePlus, X } from "lucide-react";
import { Field, FIELD_CLASS } from "../../partner/account/modals/FormModalShell";

export type AdminProfile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  photoUrl: string | null;
};

const COUNTRIES = [
  { code: "NIG", dial: "+234" },
  { code: "UK", dial: "+44" },
];

function splitPhone(phone: string) {
  const match = COUNTRIES.find((c) => phone.startsWith(c.dial));
  return match ? { code: match.code, number: phone.slice(match.dial.length).trim() } : { code: COUNTRIES[0].code, number: phone };
}

export function ProfileModal({
  profile,
  onClose,
  onSubmit,
}: {
  profile: AdminProfile;
  onClose: () => void;
  onSubmit: (profile: AdminProfile) => void;
}) {
  const initialPhone = splitPhone(profile.phone);
  const [firstName, setFirstName] = useState(profile.firstName);
  const [lastName, setLastName] = useState(profile.lastName);
  const [email, setEmail] = useState(profile.email);
  const [country, setCountry] = useState(initialPhone.code);
  const [number, setNumber] = useState(initialPhone.number);
  const [photoUrl, setPhotoUrl] = useState(profile.photoUrl);
  const fileRef = useRef<HTMLInputElement>(null);

  const pickPhoto = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoUrl(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl">
        <div className="flex items-start justify-between">
          <p className="text-2xl font-bold text-zinc-900">Update Personal Profile</p>
          <button type="button" onClick={onClose} aria-label="Close" className="text-zinc-400 hover:text-zinc-600">
            <X className="size-5" />
          </button>
        </div>
        <p className="mt-5 text-sm text-zinc-700">Update your personal information</p>

        <form
          className="mt-5 flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            const dial = COUNTRIES.find((c) => c.code === country)?.dial ?? "";
            onSubmit({
              firstName: firstName.trim(),
              lastName: lastName.trim(),
              email: email.trim(),
              phone: number.trim() ? `${dial} ${number.trim()}` : "",
              photoUrl,
            });
          }}
        >
          <button
            type="button"
            aria-label="Upload profile photo"
            onClick={() => fileRef.current?.click()}
            className="relative flex size-14 items-center justify-center overflow-hidden rounded-full bg-indigo-100 text-zinc-800 hover:bg-indigo-200"
          >
            {photoUrl ? (
              // A user-picked data URL, so next/image optimisation doesn't apply.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photoUrl} alt="" className="size-full object-cover" />
            ) : (
              <ImagePlus className="size-6" />
            )}
          </button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => pickPhoto(e.target.files?.[0])} />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="First Name" required>
              <input
                type="text"
                required
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={FIELD_CLASS}
              />
            </Field>
            <Field label="Last Name" required>
              <input
                type="text"
                required
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={FIELD_CLASS}
              />
            </Field>
          </div>

          <Field label="Email Address" required>
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={FIELD_CLASS}
            />
          </Field>

          <Field label="Phone Number">
            <div className="flex overflow-hidden rounded-xl border border-zinc-200 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
              <span className="relative flex items-center">
                <select
                  aria-label="Country code"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="appearance-none bg-white py-3.5 pl-4 pr-9 text-sm text-zinc-800 focus:outline-none"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 size-4 text-zinc-500" />
              </span>
              <input
                type="tel"
                placeholder="(234) 000-0000"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="w-full py-3.5 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
              />
            </div>
          </Field>

          <button
            type="submit"
            disabled={!firstName.trim() || !lastName.trim() || !email.trim()}
            className="mt-2 w-full rounded-full bg-blue-600 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
