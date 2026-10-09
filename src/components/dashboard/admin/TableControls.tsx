"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownUp, Funnel, Search } from "lucide-react";

export function SearchInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search Here..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-64 max-w-full rounded-full border border-zinc-200 bg-white py-3 pl-5 pr-11 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
      />
      <Search className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
    </div>
  );
}

// The first option is treated as the "no filter" choice.
export function FilterMenu<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const active = value !== options[0].value;

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-2 rounded-full border bg-white px-5 py-3 text-sm font-medium text-zinc-800 hover:bg-zinc-50 ${
          active ? "border-indigo-300" : "border-zinc-200"
        }`}
      >
        <Funnel className="size-4 text-zinc-500" />
        Filter
        {active && (
          <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-600">
            {options.find((o) => o.value === value)?.label}
          </span>
        )}
      </button>
      {open && (
        <div
          role="listbox"
          className="absolute right-0 z-20 mt-2 w-48 overflow-hidden rounded-2xl bg-white py-2 shadow-2xl shadow-black/15 ring-1 ring-zinc-100"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={value === option.value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className={`block w-full px-4 py-2 text-left text-sm hover:bg-zinc-50 ${
                value === option.value ? "font-semibold text-indigo-600" : "text-zinc-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export type SortState<K extends string> = { key: K; dir: "asc" | "desc" } | null;

export function useSort<K extends string>() {
  const [sort, setSort] = useState<SortState<K>>(null);
  const toggle = (key: K) =>
    setSort((s) => (s?.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
  return { sort, toggle };
}

export function sortRows<T, K extends string>(
  rows: T[],
  sort: SortState<K>,
  valueOf: (row: T, key: K) => string | number
) {
  if (!sort) return rows;
  const dir = sort.dir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const av = valueOf(a, sort.key);
    const bv = valueOf(b, sort.key);
    const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
    return cmp * dir;
  });
}

export function SortHeader<K extends string>({
  label,
  sortKey,
  sort,
  onSort,
  first = false,
}: {
  label: string;
  sortKey: K;
  sort: SortState<K>;
  onSort: (key: K) => void;
  first?: boolean;
}) {
  const active = sort?.key === sortKey;
  return (
    <th
      scope="col"
      aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
      className={`py-5 pr-4 font-semibold text-zinc-900 ${first ? "pl-6" : ""}`}
    >
      <button type="button" onClick={() => onSort(sortKey)} className="inline-flex items-center gap-2">
        {label}
        <ArrowDownUp className={`size-3.5 ${active ? "text-indigo-600" : "text-zinc-400"}`} />
      </button>
    </th>
  );
}

const PAGE_SIZES = [5, 10, 20];

export function usePagination<T>(rows: T[], initialSize = 10) {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSizeState] = useState(initialSize);
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  return {
    visible: rows.slice(currentPage * pageSize, (currentPage + 1) * pageSize),
    page: currentPage,
    pageCount,
    pageSize,
    setPage,
    setPageSize: (size: number) => {
      setPageSizeState(size);
      setPage(0);
    },
  };
}

export function Pagination({ pager }: { pager: Omit<ReturnType<typeof usePagination>, "visible"> }) {
  const { page, pageCount, pageSize, setPage, setPageSize } = pager;
  const button =
    "rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <label className="flex items-center gap-3 text-sm text-zinc-500">
        Rows per page
        <select
          value={pageSize}
          onChange={(e) => setPageSize(Number(e.target.value))}
          className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-sm text-zinc-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        >
          {PAGE_SIZES.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-center gap-3">
        <span className="text-sm text-zinc-500">
          Page {page + 1} of {pageCount}
        </span>
        <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)} className={button}>
          Previous
        </button>
        <button type="button" disabled={page >= pageCount - 1} onClick={() => setPage(page + 1)} className={button}>
          Next
        </button>
      </div>
    </div>
  );
}
