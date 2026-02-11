import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { formatAsOfDate } from "@/lib/formatters";
import type { ShareholderDataset } from "@/types/shareholders";

import { SiteNav } from "./site-nav";

interface SiteShellProps {
  subtitle: string;
  dataset: ShareholderDataset;
  children: React.ReactNode;
}

export function SiteShell({ subtitle, dataset, children }: SiteShellProps) {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-100 bg-white">
        <div className="bg-amber-50 py-2 text-center text-sm text-gray-600">
          Data sourced as of {formatAsOfDate(dataset.asOfDate)} from{" "}
          <a
            href={dataset.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-600 hover:underline"
          >
            {dataset.sourceLabel}
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
        <div className="bg-amber-50 py-2 text-center text-sm font-medium text-gray-700">
          {dataset.agmNote}
        </div>

        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">BNC Analytics</h1>
              <p className="mt-1 text-sm text-gray-500 sm:text-base">{subtitle}</p>
            </div>

            <Link
              href="/sign-in"
              data-testid="sign-in-button"
              className="inline-flex h-10 items-center justify-center self-start rounded-lg bg-black px-5 text-sm font-semibold text-white transition hover:bg-gray-900 sm:h-11 sm:text-base"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <SiteNav />
        {children}
      </div>
    </main>
  );
}
