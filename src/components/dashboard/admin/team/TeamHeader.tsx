import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const secondaryButton =
  "inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50";
export const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700";

export function TeamHeader({
  backHref,
  title,
  subtitle,
  children,
}: {
  backHref: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-3">
          <Link href={backHref} className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-indigo-600">
            <ArrowLeft className="size-4" />
            Back
          </Link>
          <h1 className="text-xl font-bold text-zinc-900">{title}</h1>
        </div>
        {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-3">{children}</div>}
    </div>
  );
}
