"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare, Paperclip, Phone, Send, TriangleAlert, User, UserCheck, X } from "lucide-react";
import { TICKET_STATUSES, type AdminTicket, type TicketStatus } from "@/lib/adminTickets";
import type { Message } from "@/lib/supportTickets";
import { AttendTicketModal } from "./AttendTicketModal";

const STATUS_CHIP: Record<TicketStatus, string> = {
  New: "bg-red-50 text-red-500",
  Active: "bg-blue-50 text-blue-600",
  Resolved: "bg-emerald-50 text-emerald-600",
};

const stamp = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

function Panel({ title, icon: Icon, children }: { title: string; icon?: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
      <h2 className="flex items-center gap-2 text-sm font-bold text-zinc-900">
        {Icon && <Icon className="size-4 text-zinc-600" />}
        {title}
      </h2>
      {children}
    </section>
  );
}

export function TicketDetail({ ticket }: { ticket: AdminTicket }) {
  const [status, setStatus] = useState(ticket.status);
  const [handler, setHandler] = useState(ticket.handler);
  const [messages, setMessages] = useState<Message[]>(ticket.messages);
  const [lastUpdate, setLastUpdate] = useState(ticket.lastUpdate);
  const [attending, setAttending] = useState(ticket.status === "New");
  const [response, setResponse] = useState("");
  const [attachment, setAttachment] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const touch = () => setLastUpdate(stamp());

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!response.trim()) return setError("Write a response before sending.");
    setError(null);
    setMessages((list) => [
      ...list,
      {
        author: handler ?? "Support",
        role: "support",
        timestamp: stamp(),
        text: response.trim(),
        ...(attachment ? { attachment } : {}),
      },
    ]);
    setResponse("");
    setAttachment(null);
    touch();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/dashboard/support" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-indigo-600">
          <ArrowLeft className="size-4" />
          Back
        </Link>
        <h1 className="text-xl font-bold text-zinc-900">Customer Complaint</h1>
      </div>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-zinc-200">
        <h2 className="flex items-center gap-2 text-xl font-bold text-zinc-900">
          <TriangleAlert className="size-5 shrink-0" />
          <span className="min-w-0 break-words">
            TICKET-{ticket.id} - {ticket.subject}
          </span>
        </h2>
        <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-zinc-600">
          Created: {ticket.createdAt}
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_CHIP[status]}`}>{status}</span>
        </p>
      </section>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[18rem_1fr]">
        <div className="flex flex-col gap-4">
          <Panel title="Client Details" icon={User}>
            <div className="mt-4 flex items-center gap-3 border-b border-zinc-100 pb-4">
              <span className="size-10 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-purple-600" aria-hidden="true" />
              <div>
                <p className="text-base font-semibold text-zinc-900">{ticket.userName}</p>
                <p className="text-xs text-zinc-600">ID: {ticket.customerId}</p>
              </div>
            </div>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-zinc-800">
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-zinc-500" />
                <span className="min-w-0 break-all">{ticket.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-zinc-500" />
                {ticket.phone}
              </li>
            </ul>
          </Panel>

          <Panel title="Ticket Information">
            <dl className="mt-4 flex flex-col gap-3 text-sm">
              {[
                ["Ticket ID:", ticket.id],
                ["Assigned to:", handler ?? "Unassigned"],
                ["Last Update:", lastUpdate],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-3">
                  <dt className="text-zinc-500">{label}</dt>
                  <dd className="break-all text-right text-zinc-900">{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel title="Quick Actions">
            <select
              aria-label="Change Status"
              value=""
              onChange={(e) => {
                setStatus(e.target.value as TicketStatus);
                touch();
              }}
              className="mt-4 w-full rounded-lg border border-zinc-300 bg-white px-3 py-3 text-sm text-zinc-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            >
              <option value="" disabled>
                Change Status
              </option>
              {TICKET_STATUSES.filter((s) => s !== status).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Panel>
        </div>

        <section className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
          <h2 className="flex items-center gap-2 text-sm font-bold text-zinc-900">
            <MessageSquare className="size-4 text-zinc-600" />
            Conversation History
          </h2>

          <div className="mt-5 flex flex-col gap-5">
            {messages.map((m, i) => {
              const isSupport = m.role === "support";
              return (
                <div key={i} className={`flex flex-col ${isSupport ? "items-end" : "items-start"}`}>
                  <div className={`mb-1.5 flex flex-wrap items-center gap-2 text-xs text-zinc-500 ${isSupport ? "flex-row-reverse" : ""}`}>
                    <span className="flex size-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
                      <User className="size-4" />
                    </span>
                    <span className="text-sm font-semibold text-zinc-900">{m.author}</span>
                    {isSupport && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-900">
                        <UserCheck className="size-3" />
                        Support
                      </span>
                    )}
                    <span>{m.timestamp}</span>
                  </div>
                  <div
                    className={`max-w-xl rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      isSupport ? "bg-blue-100 text-indigo-950" : "bg-zinc-100 text-zinc-900"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.attachment && (
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-zinc-500">
                      <Paperclip className="size-3" />
                      {m.attachment}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <form onSubmit={send} className="mt-6 flex flex-col gap-4 border-t border-zinc-100 pt-5">
            <label className="flex flex-col gap-2">
              <span className="text-sm text-zinc-800">Your Response</span>
              <textarea
                rows={5}
                placeholder="Enter a description..."
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                className="w-full resize-none rounded-lg border border-zinc-300 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </label>
            {error && <p className="-mt-2 text-sm text-red-500">{error}</p>}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
                >
                  <Paperclip className="size-4" />
                  Attach File
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  hidden
                  onChange={(e) => {
                    setAttachment(e.target.files?.[0]?.name ?? null);
                    e.target.value = "";
                  }}
                />
                {attachment && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-xs text-zinc-700">
                    {attachment}
                    <button type="button" aria-label="Remove attachment" onClick={() => setAttachment(null)}>
                      <X className="size-3" />
                    </button>
                  </span>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Send className="size-4" />
                Send Response
              </button>
            </div>
          </form>
        </section>
      </div>

      {attending && (
        <AttendTicketModal
          ticketId={ticket.id}
          onClose={() => setAttending(false)}
          onProceed={(name) => {
            setHandler(name);
            setStatus("Active");
            touch();
            setAttending(false);
          }}
        />
      )}
    </div>
  );
}
