"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Loader2, MessageSquare, Paperclip, Send, User } from "lucide-react";
import { partnerSupportApi, type SupportTicketDetail } from "@/lib/api/partnerSupport";
import { FormError } from "@/components/ui/FormError";
import { getErrorMessage } from "@/lib/api/errors";

export function TicketConversation({ ticketId }: { ticketId: string }) {
  const [ticket, setTicket] = useState<SupportTicketDetail | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [response, setResponse] = useState("");
  const [sendError, setSendError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const fetchTicket = () =>
    partnerSupportApi
      .getTicket(ticketId)
      .then(setTicket)
      .catch((err) => setLoadError(getErrorMessage(err)))
      .finally(() => setLoading(false));

  useEffect(() => {
    fetchTicket();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ticketId]);

  const retryLoad = () => {
    setLoading(true);
    setLoadError(null);
    fetchTicket();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!response.trim() || !ticket) return;
    setSendError(null);
    setSending(true);
    try {
      const message = await partnerSupportApi.addMessage(ticket.id, { message: response.trim() });
      setTicket((prev) => (prev ? { ...prev, messages: [...prev.messages, message] } : prev));
      setResponse("");
    } catch (err) {
      setSendError(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Link href="/partner/dashboard/support" className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-700">
          ← Back
        </Link>
        <span className="ml-2 text-lg font-bold text-zinc-900">Customer Support</span>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Loader2 className="size-4 animate-spin" />
          Loading ticket…
        </div>
      )}

      {!loading && loadError && (
        <div className="flex max-w-3xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FormError message={`Couldn't load this ticket. ${loadError}`} />
          <button
            type="button"
            onClick={retryLoad}
            className="shrink-0 self-start rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:self-auto"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !loadError && ticket && (
        <div className="max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
          <p className="flex items-center gap-2 text-lg font-bold text-zinc-900">
            <AlertTriangle className="size-4.5 text-amber-500" />
            {ticket.code} - {ticket.title}
          </p>
          <div className="mt-2 flex items-center gap-3 text-sm text-zinc-500">
            <span>Created: {ticket.createdAt}</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                ticket.status === "Active" ? "bg-indigo-50 text-indigo-600" : "bg-emerald-50 text-emerald-600"
              }`}
            >
              {ticket.status}
            </span>
          </div>

          <div className="mt-5 rounded-2xl border border-zinc-100 p-5">
            <p className="flex items-center gap-2 text-sm font-bold text-zinc-900">
              <MessageSquare className="size-4 text-zinc-400" />
              Conversation History
            </p>

            <div className="mt-4 flex flex-col gap-5">
              {ticket.messages.map((message, i) => {
                const isSupport = message.role === "support";
                return (
                  <div key={i} className={`flex flex-col ${isSupport ? "items-end" : "items-start"}`}>
                    <div className={`mb-1.5 flex items-center gap-2 text-xs text-zinc-500 ${isSupport ? "flex-row-reverse" : ""}`}>
                      <span className="flex size-6 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
                        <User className="size-3" />
                      </span>
                      <span className="font-semibold text-zinc-900">{message.author}</span>
                      {isSupport && (
                        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-500">
                          Support
                        </span>
                      )}
                      <span>{message.timestamp}</span>
                    </div>
                    <div
                      className={`max-w-md rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isSupport ? "bg-indigo-50 text-indigo-900" : "bg-zinc-100 text-zinc-700"
                      }`}
                    >
                      {message.text}
                    </div>
                    {message.attachment && (
                      <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-zinc-400">
                        <Paperclip className="size-3" />
                        {message.attachment}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <form className="mt-5 flex flex-col gap-4" onSubmit={submit}>
            {sendError && <FormError message={sendError} />}

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-900">Your Response</span>
              <textarea
                rows={4}
                placeholder="Enter a description..."
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                className="w-full resize-none rounded-xl border border-zinc-200 py-3 px-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </label>

            <div className="flex items-center justify-between">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                <Paperclip className="size-4" />
                Attach File
              </button>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
              >
                <Send className="size-4" />
                {sending ? "Sending…" : "Send Response"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
