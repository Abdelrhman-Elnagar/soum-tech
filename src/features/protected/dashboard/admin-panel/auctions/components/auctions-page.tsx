import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import { getAuctions } from "../services/auctions-admin.service";
import {
  buildAuctionsHref,
  parseAuctionsSearchParams,
  type RawSearchParams,
} from "../utils/auctions-search-params";

import { AuctionsList } from "./auctions-list";

type AuctionsPageProps = {
  searchParams: RawSearchParams;
};

export async function AuctionsPage({ searchParams }: AuctionsPageProps) {
  const { page } = parseAuctionsSearchParams(searchParams);
  const result = await getAuctions({ page });

  return (
    // key remounts the list on page change so its local state resets
    <AuctionsList key={result.page} auctions={result.items} total={result.total}>
      <DashboardPagination
        page={result.page}
        pageCount={result.pageCount}
        buildHref={buildAuctionsHref}
        className="border-t border-gray-200 px-6 py-4"
      />
    </AuctionsList>
  );
}
