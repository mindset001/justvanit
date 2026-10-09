import Link from "next/link";
import { LEGAL_PAGES } from "./legalContent";

export function LegalSidebar({ activeSlug }: { activeSlug: string }) {
  const activeIndex = LEGAL_PAGES.findIndex((page) => page.slug === activeSlug);
  const active = LEGAL_PAGES[activeIndex];
  const preceding = LEGAL_PAGES.slice(0, activeIndex);
  const following = LEGAL_PAGES.slice(activeIndex + 1);

  return (
    <nav className="-mb-4 flex w-full flex-row items-center gap-2 overflow-x-auto pb-1 lg:mb-0 lg:flex-col lg:items-stretch lg:gap-4 lg:overflow-visible lg:pb-0 lg:sticky lg:top-24 lg:w-64 lg:shrink-0 lg:self-start">
      <p className="hidden text-sm font-semibold text-navy-900 lg:block">Table of Content</p>

      {preceding.map((page) => (
        <Link
          key={page.slug}
          href={page.href}
          className="shrink-0 whitespace-nowrap rounded-lg border border-indigo-200 px-4 py-2 text-sm font-medium text-indigo-600 underline hover:text-indigo-700 lg:rounded-none lg:border-0 lg:p-0"
        >
          {page.navLabel}
        </Link>
      ))}

      <span className="w-fit shrink-0 whitespace-nowrap rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white">
        {active.navLabel}
      </span>

      {active.tocSections.map((section) => (
        <div key={section} className="hidden lg:block">
          <p className="text-sm font-semibold text-navy-900">{section}</p>
          <ul className="mt-2 flex flex-col gap-2">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="text-sm text-zinc-500">
                Sub- Content {n}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {following.map((page) => (
        <Link
          key={page.slug}
          href={page.href}
          className="shrink-0 whitespace-nowrap rounded-lg border border-indigo-200 px-4 py-2 text-sm font-medium text-indigo-600 underline hover:text-indigo-700 lg:rounded-none lg:border-0 lg:p-0"
        >
          {page.navLabel}
        </Link>
      ))}
    </nav>
  );
}
