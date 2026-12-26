import Link from "next/link";
import { Gavel } from "lucide-react";

import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import { getCurrentBids } from "../services/current-bids.service";
import {
  buildCurrentBidsHref,
  parseCurrentBidsSearchParams,
  type RawSearchParams,
} from "../utils/current-bids-search-params";

import { CurrentBidsExport } from "./current-bids-export";
import { CurrentBidsTable } from "./current-bids-table";

export async function CurrentBidsPage({ searchParams }: { searchParams: RawSearchParams }) {
  const { page } = parseCurrentBidsSearchParams(searchParams);
  const result = await getCurrentBids({ page });

  return (
    <div className="space-y-8">
      <Link
        href="/auctions"
        className="inline-flex h-12 items-center gap-3 rounded-lg bg-[#EEA820] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        <Gavel size={20} />
        اكتشف المزادات
      </Link>

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
          <h2 className="text-lg font-bold text-[#101D3A]">
            إجمالي عدد المزادات{" "}
            <span className="text-[#E5482D]">({result.total.toLocaleString("en-US")})</span>
          </h2>
          <CurrentBidsExport />
        </div>

        <CurrentBidsTable bids={result.items} />

        <DashboardPagination
          page={result.page}
          pageCount={result.pageCount}
          buildHref={buildCurrentBidsHref}
          className="border-t border-gray-200 px-6 py-4"
        />
      </section>
    </div>
  );
}
