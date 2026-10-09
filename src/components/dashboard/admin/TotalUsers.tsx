const CUSTOMERS = 12320;
const PARTNERS = 3260;
const TOTAL = 10428;

export function TotalUsers() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
      <p className="text-xl font-bold text-zinc-900">Total User</p>
      <p className="mt-2 text-sm text-zinc-500">
        This section provides an analysis or insights into orders placed by new and returning customers.
      </p>

      <p className="mt-4 text-center text-5xl font-bold text-zinc-900">
        {TOTAL.toLocaleString("en-GB")}
        <span className="ml-1.5 text-base font-medium text-zinc-400">Users</span>
      </p>

      <div className="mt-3 flex items-center justify-center">
        <div className="z-0 flex size-40 items-center justify-center rounded-full bg-blue-500 text-2xl font-bold text-white sm:size-44">
          {CUSTOMERS.toLocaleString("en-GB")}
        </div>
        <div className="z-10 -ml-10 flex size-32 items-center justify-center rounded-full bg-rose-500/80 text-2xl font-bold text-white sm:size-36">
          {PARTNERS.toLocaleString("en-GB")}
        </div>
      </div>

      <div className="mt-3 flex justify-center gap-6 text-base">
        <span className="flex items-center gap-2 text-blue-500">
          <span className="size-2.5 rounded-full bg-blue-500" />
          Customers
        </span>
        <span className="flex items-center gap-2 text-rose-500">
          <span className="size-2.5 rounded-full bg-rose-500" />
          Moving Partners
        </span>
      </div>
    </div>
  );
}
