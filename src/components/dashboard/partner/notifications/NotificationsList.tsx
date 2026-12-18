"use client";

import { useEffect, useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { FormError } from "@/components/ui/FormError";
import { partnerNotificationsApi, type PartnerNotification } from "@/lib/api/partnerNotifications";
import { getErrorMessage } from "@/lib/api/errors";

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} Minute${minutes === 1 ? "" : "s"} Ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} Hour${hours === 1 ? "" : "s"} Ago`;
  const days = Math.floor(hours / 24);
  return `${days} Day${days === 1 ? "" : "s"} Ago`;
}

export function NotificationsList() {
  const [notifications, setNotifications] = useState<PartnerNotification[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [markError, setMarkError] = useState<string | null>(null);

  const fetchNotifications = () =>
    partnerNotificationsApi
      .getAll()
      .then((res) => setNotifications(res?.notifications ?? []))
      .catch((err) => setLoadError(getErrorMessage(err)));

  useEffect(() => {
    fetchNotifications();
  }, []);

  const retry = () => {
    setLoadError(null);
    fetchNotifications();
  };

  const unread = notifications.filter((n) => !n.isRead);

  const markAllRead = async () => {
    if (!unread.length) return;
    setMarkError(null);
    try {
      await partnerNotificationsApi.markRead(unread.map((n) => n.id));
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      setMarkError(getErrorMessage(err));
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-bold text-zinc-900">Notification</p>
          <p className="mt-1 text-sm text-zinc-500">View all your notification here</p>
        </div>
        <div className="flex items-center gap-2">
          {unread.length > 0 && (
            <button
              type="button"
              onClick={markAllRead}
              className="rounded-full border border-indigo-200 px-4 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
            >
              Mark all read
            </button>
          )}
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            <CalendarDays className="size-4 text-zinc-400" />
            All
            <ChevronDown className="size-4 text-zinc-400" />
          </button>
        </div>
      </div>

      {markError && <FormError message={`Couldn't mark notifications as read. ${markError}`} />}

      {loadError ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FormError message={`Couldn't load notifications. ${loadError}`} />
          <button
            type="button"
            onClick={retry}
            className="shrink-0 self-start rounded-full border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:self-auto"
          >
            Retry
          </button>
        </div>
      ) : notifications.length === 0 ? (
        <p className="text-sm text-zinc-400">No notifications yet.</p>
      ) : (
        <div>
          {unread.length > 0 && <p className="text-sm font-bold text-red-500">New</p>}

          <div className="flex flex-col">
            {notifications.map((item, i) => (
              <div
                key={item.id}
                className={`py-5 ${i < notifications.length - 1 ? "border-b border-zinc-100" : ""} ${
                  item.isRead ? "" : "bg-red-50/30"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-base font-bold text-zinc-900">🔔 {item.title}</p>
                  <span className="shrink-0 text-sm text-zinc-400">{timeAgo(item.createdAt)}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
