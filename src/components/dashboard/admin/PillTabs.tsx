"use client";

export function PillTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { key: T; label: string }[];
  value: T;
  onChange: (key: T) => void;
}) {
  return (
    <div role="tablist" className="inline-flex max-w-full flex-wrap rounded-full bg-zinc-100 p-1">
      {tabs.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={value === key}
          onClick={() => onChange(key)}
          className={`rounded-full px-4 py-2 text-sm transition-colors ${
            value === key
              ? "border border-indigo-600 bg-white font-semibold text-zinc-900"
              : "border border-transparent text-zinc-500 hover:text-zinc-800"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
