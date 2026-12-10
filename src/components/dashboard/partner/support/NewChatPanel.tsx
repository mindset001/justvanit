"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Send, Smile } from "lucide-react";
import ChatIllustration from "../../../../../public/images/chatbot.png";
import HeadsetIcon from "../../../../../public/images/headset_mic.png";
import { partnerSupportApi } from "@/lib/api/partnerSupport";
import { FormError } from "@/components/ui/FormError";
import { getErrorMessage } from "@/lib/api/errors";

export function NewChatPanel() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [sendError, setSendError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSendError(null);
    setSending(true);
    try {
      const ticket = await partnerSupportApi.createTicket({ message: message.trim() });
      setMessage("");
      router.push(`/partner/dashboard/support/${ticket.id}`);
    } catch (err) {
      setSendError(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Link
          href="/partner/dashboard/support"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-700"
        >
          ← Back
        </Link>
        <span className="ml-2 text-lg font-bold text-zinc-900">Customer Support</span>
      </div>

      {sendError && (
        <div className="max-w-2xl">
          <FormError message={sendError} />
        </div>
      )}

      <div className="flex max-w-2xl flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-indigo-200">
        <p className="flex items-center gap-2 border-b border-zinc-100 px-6 py-5 text-base font-bold text-zinc-900">
          <Image src={HeadsetIcon} alt="" className="size-6" />
          Help Desk
        </p>

        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-12">
          <Image src={ChatIllustration} alt="" className="h-40 w-auto" />
          <p className="mt-4 text-center text-sm text-zinc-500">
            You can seek help from the customer support here!!!
          </p>
        </div>

        <form
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-500 p-3"
          onSubmit={submit}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white/80">
            <Smile className="size-4" />
          </span>
          <input
            type="text"
            placeholder="Type a message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={sending}
            className="w-full rounded-full bg-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/70 focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={sending}
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 disabled:opacity-60"
          >
            <Send className="size-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
