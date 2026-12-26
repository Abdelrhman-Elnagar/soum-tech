import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import { getRegisteredAuctions } from "../services/registered-auctions.service";
import {
  buildRegisteredAuctionsHref,
  parseRegisteredAuctionsSearchParams,
  type RawSearchParams,
} from "../utils/registered-auctions-search-params";

import { RegisteredAuctionCard } from "./registered-auction-card";
import { RegisteredAuctionsTabs } from "./registered-auctions-tabs";

export async function RegisteredAuctionsPage({
  searchParams,
}: {
  searchParams: RawSearchParams;
}) {
  const { status, page } = parseRegisteredAuctionsSearchParams(searchParams);
  const result = await getRegisteredAuctions({ status, page });

  return (
    <div className="space-y-8">
      <RegisteredAuctionsTabs activeStatus={status} />

      {result.items.length === 0 ? (
        <p className="py-16 text-center text-sm text-gray-500">
          لا توجد مزادات مسجلة في هذا القسم
        </p>
      ) : (
        <ul className="grid gap-5 xl:grid-cols-2">
          {result.items.map((auction) => (
            <li key={auction.id} className="grid">
              <RegisteredAuctionCard auction={auction} />
            </li>
          ))}
        </ul>
      )}

      <DashboardPagination
        page={result.page}
        pageCount={result.pageCount}
        buildHref={(p) => buildRegisteredAuctionsHref({ status, page: p })}
      />
    </div>
  );
}
