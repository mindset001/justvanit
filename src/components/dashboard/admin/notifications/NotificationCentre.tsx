"use client";

import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { DRAFTS, type NotificationTab } from "@/lib/adminNotifications";
import { SuccessModal } from "../../partner/SuccessModal";
import { PillTabs } from "../PillTabs";
import { DraftList } from "./DraftList";
import { NotificationAnalytics } from "./NotificationAnalytics";
import { NotificationComposer } from "./NotificationComposer";
import { SystemFeed } from "./SystemFeed";

const TABS: { key: NotificationTab; label: string }[] = [
  { key: "feed", label: "System Feed" },
  { key: "compose", label: "Compose" },
  { key: "analytics", label: "Analytics" },
  { key: "draft", label: "Draft" },
];

export function NotificationCentre({ initialTab = "feed" }: { initialTab?: NotificationTab }) {
  const [tab, setTab] = useState(initialTab);
  const [drafts, setDrafts] = useState(DRAFTS);
  const [sent, setSent] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xl font-bold text-zinc-900">Notification Centre</p>
          <p className="mt-1 text-sm text-zinc-500">Get latest update on all activities</p>
        </div>
        {(tab === "compose" || tab === "analytics") && (
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            <CalendarDays className="size-4 text-zinc-400" />
            All
            <ChevronDown className="size-4 text-zinc-400" />
          </button>
        )}
      </div>

      <div>
        <PillTabs tabs={TABS} value={tab} onChange={setTab} />
      </div>

      {tab === "feed" && <SystemFeed />}
      {tab === "compose" && <NotificationComposer />}
      {tab === "analytics" && <NotificationAnalytics />}
      {tab === "draft" && (
        <DraftList
          drafts={drafts}
          onSend={(id) => {
            setDrafts((list) => list.filter((d) => d.id !== id));
            setSent(true);
          }}
        />
      )}

      {sent && (
        <SuccessModal
          title="Notification Sent !"
          description="The notification has been successfully sent and delivered to the designated users."
          onClose={() => setSent(false)}
        />
      )}
    </div>
  );
}
