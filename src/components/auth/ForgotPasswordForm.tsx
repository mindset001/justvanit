"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, KeyRound, Mail } from "lucide-react";
import { authApi } from "@/lib/api/auth";
import { getErrorMessage } from "@/lib/api/errors";
import { FormError } from "@/components/ui/FormError";

const INPUT_CLASS =
  "w-full rounded-xl border border-zinc-200 py-3 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await authApi.initPasswordReset({ emailAddress: email.trim() });
      setSent(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="mx-auto flex w-full max-w-lg flex-col text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Mail className="size-7" />
        </span>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-zinc-900">Check your email</h1>
        <p className="mt-3 text-zinc-500">
          If an account exists for <span className="font-semibold text-zinc-900">{email}</span>, a
          password reset link has been sent to it. Follow the link to set a new password.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex items-center justify-center gap-1.5 self-center rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Back to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col">
      <span className="flex size-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
        <KeyRound className="size-6" />
      </span>
      <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-zinc-900">Forgot your password?</h1>
      <p className="mt-3 text-zinc-500">
        Enter the email address linked to your account and we&apos;ll send you a link to reset
        your password.
      </p>

      <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormError message={error} />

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

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send Reset Link"}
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
