"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, ChevronDown, Clock, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Map from "../../../../../public/images/map.jpg";
import { usePartnerProfile } from "@/lib/auth/usePartnerProfile";
import { publicReferenceApi, type SupportContactInfo } from "@/lib/api/publicReference";
import { partnerSupportApi, type SupportTicketSummary } from "@/lib/api/partnerSupport";
import { FormError } from "@/components/ui/FormError";
import { getErrorMessage } from "@/lib/api/errors";

function timeAgo(dateString: string) {
  const diffMs = Date.now() - new Date(dateString).getTime();
  if (!Number.isFinite(diffMs) || diffMs < 0) return "";
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function SupportCentre({ companyName }: { companyName?: string }) {
  const profile = usePartnerProfile();
  const displayName = companyName ?? profile.name;
  const [liveContact, setLiveContact] = useState<SupportContactInfo | null>(null);
  const [contactError, setContactError] = useState<string | null>(null);
  const [tickets, setTickets] = useState<SupportTicketSummary[] | null>(null);
  const [ticketsError, setTicketsError] = useState<string | null>(null);

  const fetchContact = () =>
    publicReferenceApi.getSupportContactInfo().then(setLiveContact).catch((err) => setContactError(getErrorMessage(err)));

  const fetchTickets = () =>
    partnerSupportApi.getTickets().then(setTickets).catch((err) => setTicketsError(getErrorMessage(err)));

  useEffect(() => {
    fetchContact();
    fetchTickets();
  }, []);

  const retryContact = () => {
    setContactError(null);
    fetchContact();
  };

  const retryTickets = () => {
    setTicketsError(null);
    setTickets(null);
    fetchTickets();
  };

  const phone = liveContact?.phone || "Not provided";
  const email = liveContact?.email || "Not provided";
  const hours = liveContact?.hours || "Not provided";
  const website = liveContact?.website || "";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-bold text-zinc-900">Hello, {displayName}</p>
          <p className="mt-1 text-sm text-zinc-500">Have any complaint, lodge your complaint below.</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          <CalendarDays className="size-4 text-zinc-400" />
          All
          <ChevronDown className="size-4 text-zinc-400" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-full bg-zinc-100 text-xs font-bold text-zinc-600">
                24
              </span>
              <p className="text-base font-bold text-zinc-900">Lodge a new complaint</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4">
              <p className="max-w-sm text-sm text-zinc-500">
                Create a new ticket, start a chat with our support to lodge your complaint
              </p>
              <Link
                href="/partner/dashboard/support/new"
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                <MessageCircle className="size-4" />
                Chat Support
              </Link>
            </div>
          </div>

          {ticketsError && (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <FormError message={`Couldn't load tickets. ${ticketsError}`} />
              <button
                type="button"
                onClick={retryTickets}
                className="shrink-0 self-start rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:self-auto"
              >
                Retry
              </button>
            </div>
          )}

          {!ticketsError && tickets && tickets.length === 0 && (
            <p className="rounded-2xl bg-white p-6 text-sm text-zinc-500 shadow-sm ring-1 ring-zinc-100">
              No tickets yet.
            </p>
          )}

          {tickets?.map((ticket) => (
            <Link
              key={ticket.id}
              href={`/partner/dashboard/support/${ticket.id}`}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 transition-colors hover:bg-zinc-50"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm font-semibold text-zinc-900">{ticket.code}</p>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    ticket.status === "Active" ? "bg-indigo-50 text-indigo-600" : "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  {ticket.status}
                </span>
              </div>
              <p className="mt-2 text-sm font-bold text-zinc-900">{ticket.title}</p>
              <p className="mt-1 line-clamp-2 text-sm text-zinc-500">{ticket.preview}</p>
              <p className="mt-3 text-xs text-zinc-400">{timeAgo(ticket.createdAt)}</p>
            </Link>
          ))}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
          <p className="text-2xl font-bold text-zinc-900">Contact Us</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            We assist you in navigating your move, provide support throughout the process, and
            ensure your business continues to thrive.
          </p>

          {contactError && (
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <FormError message={`Couldn't load contact info. ${contactError}`} />
              <button
                type="button"
                onClick={retryContact}
                className="shrink-0 self-start rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:self-auto"
              >
                Retry
              </button>
            </div>
          )}

          <div className="mt-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
                <Phone className="size-4" />
              </span>
              <span className="text-sm font-semibold text-zinc-900">{phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
                <Mail className="size-4" />
              </span>
              <span className="text-sm font-semibold text-zinc-900">{email}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
                <MapPin className="size-4" />
              </span>
              <span className="text-sm font-semibold text-zinc-900">4, Fleet Street, London, EC4A 2DQ</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
                <Clock className="size-4" />
              </span>
              <span className="text-sm font-semibold text-zinc-900">{hours}</span>
            </div>
            {website && (
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
                  <Globe className="size-4" />
                </span>
                <span className="text-sm font-semibold text-zinc-900">{website}</span>
              </div>
            )}
          </div>

          <div className="relative mt-5 h-56 w-full overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src={Map}
              alt="Map of the UK showing JustVanIt's service network"
              fill
              sizes="480px"
              className="object-cover object-[50%_65%]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
