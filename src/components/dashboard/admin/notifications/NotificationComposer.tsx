"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CloudUpload, FileText, MessageSquare, Monitor, PenSquare, Users, X, Mail } from "lucide-react";
import { Select } from "@/components/ui/Select";
import {
  DEFAULT_RECIPIENTS,
  REGIONS,
  USER_TYPES,
  estimateRecipients,
  validateMedia,
  type Channel,
  type Draft,
} from "@/lib/adminNotifications";
import { SuccessModal } from "../../partner/SuccessModal";

type Media = { id: number; name: string; url: string | null };
type Errors = { header?: string; userType?: string; region?: string; media?: string };

const CHANNELS: { value: Channel; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: "push", label: "Push Notification", icon: Monitor },
  { value: "email", label: "Email", icon: Mail },
  { value: "sms", label: "SMS", icon: MessageSquare },
];

const inputClass =
  "w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

function Card({ title, icon: Icon, aside, children }: { title: string; icon?: React.ComponentType<{ className?: string }>; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-3 text-xl font-medium text-zinc-900">
          {Icon && <Icon className="size-6 text-zinc-700" />}
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

export function NotificationComposer({ draft }: { draft?: Draft }) {
  const router = useRouter();
  const editing = !!draft;
  const [channel, setChannel] = useState<Channel>(draft?.channel ?? "email");
  const [userType, setUserType] = useState(draft?.userType ?? "");
  const [region, setRegion] = useState(draft?.region ?? "");
  const [internalTitle, setInternalTitle] = useState(draft?.internalTitle ?? "");
  const [header, setHeader] = useState(draft?.header ?? "");
  const [subHeader, setSubHeader] = useState(draft?.subHeader ?? "");
  const [description, setDescription] = useState(draft?.description ?? "");
  const [showExtra, setShowExtra] = useState(false);
  const [media, setMedia] = useState<Media[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [modal, setModal] = useState<"saved" | "sent" | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const replaceId = useRef<number | null>(null);
  const nextId = useRef(0);
  const mediaRef = useRef(media);

  useEffect(() => {
    mediaRef.current = media;
  }, [media]);
  // Preview URLs are object URLs, so release them when the composer goes away.
  useEffect(() => () => mediaRef.current.forEach((m) => m.url && URL.revokeObjectURL(m.url)), []);

  const addFiles = (files: FileList | File[]) => {
    const list = Array.from(files);
    const problem = list.map(validateMedia).find(Boolean);
    setErrors((e) => ({ ...e, media: problem ?? undefined }));

    const accepted = list.filter((f) => !validateMedia(f));
    setMedia((current) => {
      let next = [...current];
      for (const file of accepted) {
        const item: Media = {
          id: nextId.current++,
          name: file.name,
          url: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
        };
        const target = replaceId.current;
        if (target !== null && next.some((m) => m.id === target)) {
          next = next.map((m) => {
            if (m.id !== target) return m;
            if (m.url) URL.revokeObjectURL(m.url);
            return item;
          });
          replaceId.current = null;
        } else {
          next.push(item);
        }
      }
      return next;
    });
    replaceId.current = null;
  };

  const removeMedia = (id: number) =>
    setMedia((list) => {
      const gone = list.find((m) => m.id === id);
      if (gone?.url) URL.revokeObjectURL(gone.url);
      return list.filter((m) => m.id !== id);
    });

  const validate = (forSending: boolean) => {
    const next: Errors = {
      header: header.trim() ? undefined : "Enter a header for the notification.",
      userType: forSending && !userType ? "Select who should receive this." : undefined,
      region: forSending && !region ? "Select a region." : undefined,
      media: errors.media,
    };
    setErrors(next);
    return !next.header && !next.userType && !next.region;
  };

  const recipients = estimateRecipients(userType, region);
  const finish = () => router.push(`/admin/dashboard/notifications?tab=${modal === "saved" ? "draft" : "feed"}`);

  return (
    <div className="flex flex-col gap-6">
      {editing && (
        <div className="flex items-center gap-3">
          <Link href="/admin/dashboard/notifications?tab=draft" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-indigo-600">
            <ArrowLeft className="size-4" />
            Back
          </Link>
          <h1 className="text-xl font-bold text-zinc-900">Notification Centre</h1>
        </div>
      )}

      <div>
        <h2 className="text-3xl font-bold text-zinc-900">{editing ? "Edit Draft" : "Compose"}</h2>
        <p className="mt-3 text-sm text-zinc-800">
          Create and configure your notification. Preview how it renders across different channels in real-time.
        </p>
      </div>

      <div className="flex max-w-2xl flex-col gap-5">
        <Card title="Delivery Channels">
          <div role="radiogroup" aria-label="Delivery channel" className="mt-5 flex flex-wrap gap-2 rounded-lg bg-zinc-100 p-2">
            {CHANNELS.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={channel === value}
                onClick={() => setChannel(value)}
                className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm transition-colors ${
                  channel === value ? "border-indigo-600 bg-indigo-50 font-semibold text-zinc-900" : "border-transparent text-zinc-600 hover:text-zinc-900"
                }`}
              >
                <Icon className="size-4" />
                {label}
              </button>
            ))}
          </div>
        </Card>

        <Card
          title="Audience"
          icon={Users}
          aside={
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs text-zinc-900">
              <span className="size-2 rounded-full bg-indigo-600" />
              <span className="font-bold">{(userType || region ? recipients : DEFAULT_RECIPIENTS).toLocaleString("en-GB")}</span> RECIPIENTS
            </span>
          }
        >
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-semibold text-zinc-900">User Type</p>
              <Select value={userType} onChange={(v) => { setUserType(v); setErrors((e) => ({ ...e, userType: undefined })); }} options={USER_TYPES} placeholder="Select User" triggerClassName="!rounded-lg !py-3" />
              {errors.userType && <p className="mt-1 text-xs text-red-500">{errors.userType}</p>}
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-zinc-900">Region</p>
              <Select value={region} onChange={(v) => { setRegion(v); setErrors((e) => ({ ...e, region: undefined })); }} options={REGIONS} placeholder="Select Region" triggerClassName="!rounded-lg !py-3" />
              {errors.region && <p className="mt-1 text-xs text-red-500">{errors.region}</p>}
            </div>
          </div>
        </Card>

        <Card title="Message Content" icon={PenSquare}>
          <label className="mt-4 block">
            <span className="text-sm">
              <span className="font-semibold text-zinc-900">Internal Title</span> <span className="text-zinc-700">(Not seen by Users)</span>
            </span>
            <input
              type="text"
              value={internalTitle}
              placeholder="e.g, Q3 System Maintenances Alert"
              onChange={(e) => setInternalTitle(e.target.value)}
              className={`${inputClass} mt-2 border-zinc-300`}
            />
          </label>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-zinc-900">
                Header <span className="text-red-500">*</span>
              </span>
              <input
                type="text"
                value={header}
                placeholder="Enter notification message header/title"
                onChange={(e) => {
                  setHeader(e.target.value);
                  setErrors((prev) => ({ ...prev, header: undefined }));
                }}
                aria-invalid={!!errors.header}
                className={`${inputClass} mt-2 ${errors.header ? "border-red-400" : "border-zinc-300"}`}
              />
              {errors.header && <span className="mt-1 block text-xs text-red-500">{errors.header}</span>}
            </label>
            <label className="block">
              <span className="text-sm">
                <span className="font-semibold text-zinc-900">Sub Header</span> <span className="text-zinc-700">(Optional)</span>
              </span>
              <input
                type="text"
                value={subHeader}
                placeholder="Enter notification message sub header"
                onChange={(e) => setSubHeader(e.target.value)}
                className={`${inputClass} mt-2 border-zinc-300`}
              />
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-sm text-zinc-800">Description</span>
            <textarea
              rows={7}
              value={description}
              placeholder="Enter a description..."
              onChange={(e) => setDescription(e.target.value)}
              className={`${inputClass} mt-2 resize-none border-zinc-300`}
            />
          </label>

          <p className="mt-6 text-sm">
            <button type="button" onClick={() => setShowExtra((s) => !s)} className="font-medium text-blue-600 underline">
              {showExtra ? "Hide Additional Details" : "Show Additional Details"}
            </button>{" "}
            <span className="text-zinc-700">(Optional)</span>
          </p>

          {showExtra && (
            <div className="mt-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  addFiles(e.dataTransfer.files);
                }}
                className={`flex h-36 w-full max-w-72 flex-col items-center justify-center rounded-lg text-center ${dragging ? "bg-indigo-100" : "bg-zinc-100"}`}
              >
                <CloudUpload className="size-12 text-zinc-400" strokeWidth={1} />
                <p className="mt-3 text-xs font-semibold text-zinc-900">
                  Drag and drop files or{" "}
                  <button
                    type="button"
                    onClick={() => {
                      replaceId.current = null;
                      fileRef.current?.click();
                    }}
                    className="font-bold text-blue-600 underline"
                  >
                    Browse
                  </button>
                </p>
              </div>
              <input
                ref={fileRef}
                type="file"
                multiple
                hidden
                accept=".psd,.jpg,.jpeg,.svg,.png,.mp3,.mp4,.doc,.pdf"
                onChange={(e) => {
                  if (e.target.files) addFiles(e.target.files);
                  e.target.value = "";
                }}
              />
              <p className="mt-2 text-[11px] text-zinc-900">
                Supported formats are *.Psd, jpg, Svg , png, mp3, mp4, doc, pdf, max size 20MB
              </p>
              {errors.media && <p className="mt-1 text-xs text-red-500">{errors.media}</p>}

              {media.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-zinc-900">Uploaded Media</p>
                  <ul className="mt-2 flex flex-wrap gap-3">
                    {media.map((m) => (
                      <li key={m.id} className="group relative size-24 overflow-hidden rounded-md bg-zinc-100 ring-1 ring-zinc-200">
                        {m.url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={m.url} alt={m.name} className="size-full object-cover" />
                        ) : (
                          <span className="flex size-full flex-col items-center justify-center gap-1 p-2 text-center text-[10px] text-zinc-600">
                            <FileText className="size-6" />
                            <span className="line-clamp-2 break-all">{m.name}</span>
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            replaceId.current = m.id;
                            fileRef.current?.click();
                          }}
                          className="absolute inset-x-0 bottom-0 bg-black/50 py-1 text-[10px] font-semibold text-white"
                        >
                          Replace Image
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${m.name}`}
                          onClick={() => removeMedia(m.id)}
                          className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-black/50 text-white"
                        >
                          <X className="size-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </Card>

        <div className="flex flex-wrap items-center justify-end gap-4 pb-6">
          <button
            type="button"
            onClick={() => validate(false) && setModal("saved")}
            className="rounded-full border border-zinc-400 bg-white px-6 py-3.5 text-base text-zinc-900 transition-colors hover:bg-zinc-50"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => validate(true) && setModal("sent")}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Send Now
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      {modal === "sent" && (
        <SuccessModal
          title="Notification Sent !"
          description="The notification has been successfully sent and delivered to the designated users."
          onClose={finish}
        />
      )}
      {modal === "saved" && (
        <SuccessModal
          title="Notification Saved !"
          description="Your composed notification is saved as a draft. You can edit it or send it whenever you're ready."
          onClose={finish}
        />
      )}
    </div>
  );
}
