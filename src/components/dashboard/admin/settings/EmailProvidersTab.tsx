"use client";

import { useEffect, useState } from "react";
import { Mail, Plus, Pencil, Trash2, Star, Loader2 } from "lucide-react";
import { FormError } from "@/components/ui/FormError";
import { Switch } from "@/components/modals/Switch";
import { DeactivateConfirmModal } from "../partners/DeactivateConfirmModal";
import { EmailProviderFormModal } from "./EmailProviderFormModal";
import { getErrorMessage } from "@/lib/api/errors";
import {
  adminApi,
  EMAIL_PROVIDER_LABELS,
  type EmailServiceProvider,
  type EmailServiceProviderPayload,
} from "@/lib/api/admin";

function maskKey(key: string) {
  if (!key) return "Not shown";
  return key.length <= 4 ? "••••" : `••••${key.slice(-4)}`;
}

type PendingAction =
  | { type: "delete"; provider: EmailServiceProvider }
  | { type: "set-default"; provider: EmailServiceProvider }
  | { type: "set-status"; provider: EmailServiceProvider; next: boolean };

export function EmailProvidersTab() {
  const [providers, setProviders] = useState<EmailServiceProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [formModal, setFormModal] = useState<"add" | EmailServiceProvider | null>(null);
  const [pending, setPending] = useState<PendingAction | null>(null);

  const fetchProviders = () =>
    adminApi
      .listEmailProviders()
      .then(setProviders)
      .catch((err) => setLoadError(getErrorMessage(err)))
      .finally(() => setLoading(false));

  useEffect(() => {
    fetchProviders();
  }, []);

  const load = () => {
    setLoading(true);
    setLoadError(null);
    fetchProviders();
  };

  const runAction = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setActionError(null);
    try {
      await fn();
      load();
      setPending(null);
      setFormModal(null);
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-lg font-bold text-zinc-900">Email Providers</p>
          <p className="mt-1 max-w-lg text-sm text-zinc-500">
            Controls which service sends real system emails (verification, password reset,
            notifications). Changes here affect production immediately.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFormModal("add")}
          className="flex shrink-0 items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          <Plus className="size-4" />
          Add Provider
        </button>
      </div>

      <div className="mt-4 max-w-2xl">
        <FormError message={actionError} />
      </div>

      {loading ? (
        <div className="mt-6 flex items-center gap-2 text-sm text-zinc-500">
          <Loader2 className="size-4 animate-spin" />
          Loading email providers…
        </div>
      ) : loadError ? (
        <div className="mt-4 max-w-2xl">
          <FormError message={`Couldn't load email providers. ${loadError}`} />
        </div>
      ) : providers.length === 0 ? (
        <p className="mt-6 text-sm text-zinc-500">No email providers configured yet.</p>
      ) : (
        <div className="mt-4 flex max-w-2xl flex-col gap-3">
          {providers.map((p) => (
            <div key={p.id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-100">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-50 text-zinc-500 ring-1 ring-zinc-200">
                    <Mail className="size-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-zinc-900">
                        {EMAIL_PROVIDER_LABELS[p.provider] ?? `Provider #${p.provider}`}
                      </p>
                      {p.isDefault && (
                        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-600">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-zinc-500">
                      {p.senderName} <span className="text-zinc-400">&lt;{p.senderEmail}&gt;</span>
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">API Key: {maskKey(p.apiKey)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Switch
                    checked={p.status ?? true}
                    onChange={(next) => setPending({ type: "set-status", provider: p, next })}
                  />
                  <button
                    type="button"
                    aria-label="Edit provider"
                    onClick={() => setFormModal(p)}
                    className="text-zinc-400 hover:text-zinc-600"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete provider"
                    onClick={() => setPending({ type: "delete", provider: p })}
                    className="text-zinc-400 hover:text-red-600"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>

              {!p.isDefault && (
                <button
                  type="button"
                  onClick={() => setPending({ type: "set-default", provider: p })}
                  className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  <Star className="size-3.5" />
                  Set as default
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {formModal && (
        <EmailProviderFormModal
          mode={formModal === "add" ? "add" : "edit"}
          initial={formModal === "add" ? undefined : formModal}
          onClose={() => setFormModal(null)}
          onSubmit={(payload: EmailServiceProviderPayload) =>
            runAction(() =>
              formModal === "add"
                ? adminApi.addEmailProvider(payload)
                : adminApi.updateEmailProvider(formModal.id, payload)
            )
          }
        />
      )}

      {pending?.type === "delete" && (
        <DeactivateConfirmModal
          title="Delete this email provider?"
          description={`This permanently removes "${pending.provider.senderName}". If it's the active default, system emails will stop sending until another provider is set.`}
          confirmLabel={busy ? "Deleting…" : "Delete Provider"}
          destructive
          onClose={() => setPending(null)}
          onConfirm={() => runAction(() => adminApi.deleteEmailProvider(pending.provider.id))}
        />
      )}

      {pending?.type === "set-default" && (
        <DeactivateConfirmModal
          title="Set as default provider?"
          description={`All outgoing system email will route through "${pending.provider.senderName}" going forward.`}
          confirmLabel={busy ? "Saving…" : "Set as Default"}
          onClose={() => setPending(null)}
          onConfirm={() => runAction(() => adminApi.setDefaultEmailProvider(pending.provider.id, true))}
        />
      )}

      {pending?.type === "set-status" && (
        <DeactivateConfirmModal
          title={pending.next ? "Activate this provider?" : "Deactivate this provider?"}
          description={
            pending.next
              ? `"${pending.provider.senderName}" will be available to send system email again.`
              : `"${pending.provider.senderName}" will stop sending system email until reactivated.`
          }
          confirmLabel={busy ? "Saving…" : pending.next ? "Activate" : "Deactivate"}
          destructive={!pending.next}
          onClose={() => setPending(null)}
          onConfirm={() => runAction(() => adminApi.setEmailProviderStatus(pending.provider.id, pending.next))}
        />
      )}
    </div>
  );
}
