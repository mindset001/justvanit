"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FormModalShell, Field, FIELD_CLASS } from "../../partner/account/modals/FormModalShell";
import { EMAIL_PROVIDER_LABELS, type EmailServiceProvider, type EmailServiceProviderPayload } from "@/lib/api/admin";

const PROVIDER_OPTIONS = Object.entries(EMAIL_PROVIDER_LABELS).map(([value, label]) => ({
  value: Number(value),
  label,
}));

export function EmailProviderFormModal({
  mode,
  initial,
  onClose,
  onSubmit,
}: {
  mode: "add" | "edit";
  initial?: EmailServiceProvider;
  onClose: () => void;
  onSubmit: (payload: EmailServiceProviderPayload) => void;
}) {
  const [provider, setProvider] = useState(initial?.provider ?? PROVIDER_OPTIONS[0]?.value ?? 1);
  const [apiKey, setApiKey] = useState("");
  const [authorizationHeaderKey, setAuthorizationHeaderKey] = useState("");
  const [senderEmail, setSenderEmail] = useState(initial?.senderEmail ?? "");
  const [senderName, setSenderName] = useState(initial?.senderName ?? "");
  const [baseUrl, setBaseUrl] = useState(initial?.baseUrl ?? "");
  const [relativePath, setRelativePath] = useState(initial?.relativePath ?? "");
  const [showApiKey, setShowApiKey] = useState(false);

  return (
    <FormModalShell
      title={mode === "add" ? "Add Email Provider" : "Edit Email Provider"}
      sectionTitle="Provider Details"
      description="This configures where real system emails (verification, password reset, notifications) are sent from. Changes take effect immediately."
      submitLabel={mode === "add" ? "Add Provider" : "Save Changes"}
      widthClass="max-w-md"
      canSubmit={Boolean(
        apiKey.trim() &&
          authorizationHeaderKey.trim() &&
          senderEmail.trim() &&
          senderName.trim() &&
          baseUrl.trim() &&
          relativePath.trim()
      )}
      onClose={onClose}
      onSubmit={() =>
        onSubmit({ provider, apiKey, authorizationHeaderKey, senderEmail, senderName, baseUrl, relativePath })
      }
    >
      <Field label="Provider" required>
        <select
          value={provider}
          onChange={(e) => setProvider(Number(e.target.value))}
          className={FIELD_CLASS}
        >
          {PROVIDER_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="API Key" required>
        <div className="relative">
          <input
            type={showApiKey ? "text" : "password"}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={mode === "edit" ? "Re-enter the API key to confirm this update" : "Enter API key"}
            autoComplete="off"
            className={`${FIELD_CLASS} pr-11`}
          />
          <button
            type="button"
            onClick={() => setShowApiKey((v) => !v)}
            aria-label={showApiKey ? "Hide API key" : "Show API key"}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-700"
          >
            {showApiKey ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        {mode === "edit" && (
          <span className="text-xs text-zinc-500">
            Not shown for security — it must be re-entered on every edit, even if unchanged.
          </span>
        )}
      </Field>

      <Field label="Authorization Header Key" required>
        <input
          type={showApiKey ? "text" : "password"}
          value={authorizationHeaderKey}
          onChange={(e) => setAuthorizationHeaderKey(e.target.value)}
          placeholder={mode === "edit" ? "Re-enter to confirm this update" : "e.g. Bearer"}
          autoComplete="off"
          className={FIELD_CLASS}
        />
      </Field>

      <Field label="Sender Email" required>
        <input
          type="email"
          value={senderEmail}
          onChange={(e) => setSenderEmail(e.target.value)}
          placeholder="no-reply@justvanit.uk"
          className={FIELD_CLASS}
        />
      </Field>

      <Field label="Sender Name" required>
        <input
          type="text"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          placeholder="JustVanIt"
          className={FIELD_CLASS}
        />
      </Field>

      <Field label="Base URL" required>
        <input
          type="text"
          value={baseUrl}
          onChange={(e) => setBaseUrl(e.target.value)}
          placeholder="https://api.provider.com"
          className={FIELD_CLASS}
        />
      </Field>

      <Field label="Relative Path" required>
        <input
          type="text"
          value={relativePath}
          onChange={(e) => setRelativePath(e.target.value)}
          placeholder="/v3/mail/send"
          className={FIELD_CLASS}
        />
      </Field>
    </FormModalShell>
  );
}
