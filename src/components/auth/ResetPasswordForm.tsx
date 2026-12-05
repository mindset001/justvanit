"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Lock } from "lucide-react";
import { authApi } from "@/lib/api/auth";
import { getErrorMessage } from "@/lib/api/errors";
import { FormError } from "@/components/ui/FormError";

const INPUT_CLASS =
  "w-full rounded-xl border border-zinc-200 py-3 pl-10 pr-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

// Confirmed against the live API schema: 8-100 characters.
const MIN_PASSWORD_LENGTH = 8;

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resetToken = searchParams.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!resetToken) {
      setError("This reset link is missing its token. Request a new one from the forgot password page.");
      return;
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (password !== confirmPassword) {
      setError("Password and confirm password do not match.");
      return;
    }

    setSubmitting(true);
    try {
      await authApi.resetPassword({ password, confirmPassword, resetToken });
      router.push("/login?reset=1");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col">
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Set a new password</h1>
      <p className="mt-3 text-zinc-500">Choose a new password for your account.</p>

      <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormError message={error} />
        {!resetToken && (
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700">
            This link is missing its reset token. Open it from the password reset email, or{" "}
            <Link href="/forgot-password" className="underline">
              request a new link
            </Link>
            .
          </p>
        )}

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-zinc-900">
            New Password
            <span className="ml-0.5 text-red-500">*</span>
          </span>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
            <input
              type={showPassword ? "text" : "password"}
              required
              minLength={MIN_PASSWORD_LENGTH}
              placeholder="Enter New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={INPUT_CLASS}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-zinc-900">
            Confirm Password
            <span className="ml-0.5 text-red-500">*</span>
          </span>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Re-enter New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
            {submitting ? "Resetting..." : "Reset Password"}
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
