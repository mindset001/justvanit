"use client";

import { useRef, useState } from "react";
import { CloudUpload, FileUp, LoaderCircle } from "lucide-react";
import { parseTeamCsv } from "@/lib/adminTeam";

export type CsvUpload = {
  id: number;
  name: string;
  size: number;
  status: "uploading" | "done" | "unsupported" | "failed";
  detail?: string;
};

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)}Kb` : `${(bytes / (1024 * 1024)).toFixed(1)}Mb`;

export function useCsvUploads() {
  const [uploads, setUploads] = useState<CsvUpload[]>([]);
  const nextId = useRef(0);

  const patch = (id: number, changes: Partial<CsvUpload>) =>
    setUploads((list) => list.map((u) => (u.id === id ? { ...u, ...changes } : u)));

  const addFiles = (files: FileList | File[]) => {
    for (const file of Array.from(files)) {
      const id = nextId.current++;
      const base = { id, name: file.name, size: file.size };

      if (!file.name.toLowerCase().endsWith(".csv")) {
        setUploads((list) => [...list, { ...base, status: "unsupported" }]);
        continue;
      }

      setUploads((list) => [...list, { ...base, status: "uploading" }]);
      file
        .text()
        .then((text) => {
          const parsed = parseTeamCsv(text);
          if ("error" in parsed) patch(id, { status: "failed", detail: parsed.error });
          else patch(id, { status: "done", detail: `${parsed.members.length} team member${parsed.members.length === 1 ? "" : "s"}` });
        })
        .catch(() => patch(id, { status: "failed", detail: "The file could not be read." }));
    }
  };

  const remove = (id: number) => setUploads((list) => list.filter((u) => u.id !== id));

  return {
    uploads,
    addFiles,
    remove,
    uploading: uploads.some((u) => u.status === "uploading"),
    ready: uploads.some((u) => u.status === "done"),
  };
}

export function CsvUploader({ csv, error }: { csv: ReturnType<typeof useCsvUploads>; error?: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const pick = () => inputRef.current?.click();
  const replace = (id: number) => {
    csv.remove(id);
    pick();
  };

  return (
    <div className="flex max-w-lg flex-col gap-4">
      <section className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
        <h2 className="text-lg font-bold text-zinc-900">Upload CSV file</h2>
        <p className="mt-2 text-sm text-zinc-800">
          Kindly drag the CSV here or click on the browse button to access your local storage to upload CSV file.
        </p>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            csv.addFiles(e.dataTransfer.files);
          }}
          className={`mt-5 flex h-72 flex-col items-center justify-center rounded-lg border border-dashed border-indigo-600 px-4 text-center ${
            dragging ? "bg-indigo-100/70" : "bg-indigo-50/40"
          }`}
        >
          <CloudUpload className="size-20 text-indigo-600" strokeWidth={1} />
          <p className="mt-6 text-sm font-medium text-zinc-900">
            Drag &amp; drop files or{" "}
            <button type="button" onClick={pick} className="font-semibold text-indigo-600 underline">
              Browse
            </button>
          </p>
          <p className="mt-2 text-xs text-zinc-700">Supported formats: CSV</p>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,text/csv"
            multiple
            hidden
            onChange={(e) => {
              if (e.target.files) csv.addFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>
        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
      </section>

      {csv.uploads.length > 0 && (
        <section className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200">
          <h2 className="text-base font-semibold text-zinc-900">File Upload</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {csv.uploads.map((upload) => {
              const isError = upload.status === "unsupported" || upload.status === "failed";
              return (
                <li key={upload.id}>
                  <div
                    className={`relative flex items-center gap-3 overflow-hidden rounded-lg border px-3 py-2.5 ${
                      isError
                        ? "border-red-300 bg-gradient-to-r from-red-50 to-white"
                        : upload.status === "done"
                          ? "border-indigo-400 bg-white"
                          : "border-zinc-200 bg-indigo-50/40"
                    }`}
                  >
                    <FileUp className="size-6 shrink-0 text-zinc-700" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-zinc-900">{upload.name}</p>
                      <p className="text-xs text-zinc-600">
                        {formatSize(upload.size)}
                        {upload.status === "done" && upload.detail ? ` · ${upload.detail}` : ""}
                      </p>
                    </div>
                    {upload.status === "uploading" && (
                      <LoaderCircle className="size-6 animate-spin text-indigo-500" aria-label="Uploading" />
                    )}
                    {(upload.status === "done" || upload.status === "unsupported") && (
                      <button
                        type="button"
                        onClick={() => replace(upload.id)}
                        className="rounded-full bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-950 hover:bg-amber-100"
                      >
                        Replace
                      </button>
                    )}
                    {upload.status === "failed" && (
                      <button
                        type="button"
                        onClick={() => replace(upload.id)}
                        className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
                      >
                        Try Again
                      </button>
                    )}
                    {isError && <span className="absolute inset-x-0 bottom-0 h-0.5 w-1/3 bg-red-600" />}
                  </div>
                  {upload.status === "unsupported" && (
                    <p className="mt-1 text-xs text-red-600">
                      This document is not supported, please delete and upload another file.
                    </p>
                  )}
                  {upload.status === "failed" && (
                    <p className="mt-1 text-xs text-red-600">Failed{upload.detail ? ` — ${upload.detail}` : ""}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
