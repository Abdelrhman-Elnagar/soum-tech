import { DashboardPagination } from "../../../../../features/protected/dashboard/shared/components/dashboard-paginationshared/components/dashboard-pagination";
import {
  getAuctionNameOptions,
  getMyAuctions,
  getMyAuctionsCounts,
} from "../services/my-auctions.service";
import {
  buildMyAuctionsHref,
  parseMyAuctionsSearchParams,
  type RawSearchParams,
} from "../utils/my-auctions-search-params";

import { MyAuctionsTable } from "./my-auctions-table";
import { MyAuctionsTabs } from "./my-auctions-tabs";

export async function MyAuctionsPage({ searchParams }: { searchParams: RawSearchParams }) {
  const { tab, page } = parseMyAuctionsSearchParams(searchParams);

  const [result, counts, auctionNames] = await Promise.all([
    getMyAuctions({ tab, page }),
    getMyAuctionsCounts(),
    getAuctionNameOptions(),
  ]);

  return (
    <div className="space-y-8">
      <MyAuctionsTabs activeTab={tab} />

      {/* key remounts the table on tab / page change so its local state resets */}
      <MyAuctionsTable
        key={`${tab}-${result.page}`}
        tab={tab}
        auctions={result.items}
        total={counts[tab]}
        auctionNames={auctionNames}
      >
        <DashboardPagination
          page={result.page}
          pageCount={result.pageCount}
          buildHref={(p) => buildMyAuctionsHref({ tab, page: p })}
          className="border-t border-gray-200 px-6 py-4"
        />
      </MyAuctionsTable>
    </div>
  );
}
