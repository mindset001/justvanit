"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight, Search, SlidersHorizontal } from "lucide-react";
import { TRANSACTIONS, type Transaction } from "@/lib/transactions";

type SortKey = keyof Transaction;

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "jobId", label: "Job ID" },
  { key: "type", label: "Transaction Type" },
  { key: "amount", label: "Amount" },
  { key: "status", label: "Status" },
  { key: "date", label: "Date" },
];

export function TransactionsTable() {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((v) => !v);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const rows = useMemo(() => {
    let result = TRANSACTIONS;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (t) => t.jobId.toLowerCase().includes(q) || t.type.toLowerCase().includes(q) || t.status.toLowerCase().includes(q)
      );
    }
    if (sortKey) {
      result = [...result].sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
        return sortAsc ? cmp : -cmp;
      });
    }
    return result;
  }, [query, sortKey, sortAsc]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-2xl font-bold text-zinc-900">All Transaction</p>
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <input
              type="text"
              placeholder="Search Here..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-56 rounded-full border border-zinc-200 py-2.5 pl-4 pr-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
            <Search className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          </div>
          <button
            type="button"
            aria-label="Filter transactions"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 hover:bg-zinc-50"
          >
            <SlidersHorizontal className="size-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-zinc-100">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-100">
              {COLUMNS.map(({ key, label }) => (
                <th key={key} className="px-6 py-4 font-semibold text-zinc-900">
                  <button
                    type="button"
                    onClick={() => toggleSort(key)}
                    className="inline-flex items-center gap-1.5 hover:text-indigo-600"
                  >
                    {label}
                    <ArrowUpDown className="size-3.5 text-zinc-400" />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((t, i) => (
              <tr key={i} className={i < rows.length - 1 ? "border-b border-zinc-100" : ""}>
                <td className="px-6 py-5 font-medium text-zinc-900">{t.jobId}</td>
                <td className="px-6 py-5 text-zinc-600">{t.type}</td>
                <td className="px-6 py-5 text-zinc-900">£ {t.amount}</td>
                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      t.status === "Successful" ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                    }`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="px-6 py-5 text-zinc-600">{t.date}</td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-sm text-zinc-400">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-zinc-500">
          Rows per page
          <span className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-zinc-700">
            1
            <ChevronDown className="size-3.5 text-zinc-400" />
          </span>
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-500 hover:bg-zinc-50"
          >
            <ChevronLeft className="size-4" />
            Previous
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-500 hover:bg-zinc-50"
          >
            Next
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
