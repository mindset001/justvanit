"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { authApi } from "@/lib/api/auth";
import { getErrorMessage } from "@/lib/api/errors";
import { FormError } from "@/components/ui/FormError";

const INPUT_CLASS =
  "w-full rounded-xl border border-zinc-200 py-3 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

export function VerifyAccountForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") ?? "");
  const [otp, setOtp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);
    try {
      await authApi.verifyAccount({ registeredEmail: email.trim(), otp: otp.trim() });
      router.push("/login?verified=1");
    } catch (err) {
      const message = getErrorMessage(err);
      // Confirmed live: on a wrong/expired OTP the API returns isSuccess: false with HTTP 400
      // (correctly treated as a failure above — we don't navigate), but the message string itself
      // reads "Verification successful." — a backend copy/paste bug. Never show that verbatim.
      setError(/success/i.test(message) ? "That code is invalid or has expired. Check the code or request a new one." : message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }
    // Confirmed live: the API requires a non-empty expiredOtp ("The ExpiredOtp field is
    // required"), so a first-time resend with nothing typed yet would always fail.
    if (!otp.trim()) {
      setError("Enter the code you received (even if it's expired) before requesting a new one.");
      return;
    }
    setError(null);
    setNotice(null);
    setResending(true);
    try {
      await authApi.regenerateOtp({ registeredEmail: email.trim(), expiredOtp: otp.trim() });
      setNotice("A new code has been sent to your email.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col">
      <span className="flex size-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
        <ShieldCheck className="size-6" />
      </span>
      <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-zinc-900">Verify your account</h1>
      <p className="mt-3 text-zinc-500">
        We&apos;ve sent a one-time code to your email address. Enter it below to activate your
        account.
      </p>

      <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormError message={error} />
        {notice && (
          <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">{notice}</p>
        )}

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-zinc-900">
            Email
            <span className="ml-0.5 text-red-500">*</span>
          </span>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="email"
              required
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-zinc-900">
            Verification Code
            <span className="ml-0.5 text-red-500">*</span>
          </span>
          <div className="relative">
            <ShieldCheck className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              required
              inputMode="numeric"
              placeholder="Enter the 6-digit code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className={`${INPUT_CLASS} tracking-widest`}
            />
          </div>
        </label>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="text-sm font-medium text-indigo-600 underline hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {resending ? "Sending..." : "Resend code"}
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Verifying..." : "Verify Account"}
            <ArrowRight className="size-4" />
          </button>
        </div>
      </form>

      <div className="mt-8 border-t border-zinc-100 pt-6 text-center text-sm text-zinc-500">
        <Link href="/login" className="font-medium text-indigo-600 underline hover:text-indigo-700">
          Back to Login
        </Link>
      </div>
    </div>
  );
}
