import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import { getBids } from "../services/bids-admin.service";
import {
  buildBidsHref,
  parseBidsSearchParams,
  type RawSearchParams,
} from "../utils/bids-search-params";

import { BidsTable } from "./bids-table";
import { BidsToolbar } from "./bids-toolbar";

type BidsPageProps = {
  searchParams: RawSearchParams;
};

export async function BidsPage({ searchParams }: BidsPageProps) {
  const { page } = parseBidsSearchParams(searchParams);
  const result = await getBids({ page });

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <BidsToolbar total={result.total} />

      <BidsTable bids={result.items} />

      <DashboardPagination
        page={result.page}
        pageCount={result.pageCount}
        buildHref={buildBidsHref}
        className="border-t border-gray-200 px-6 py-4"
      />
    </section>
  );
}