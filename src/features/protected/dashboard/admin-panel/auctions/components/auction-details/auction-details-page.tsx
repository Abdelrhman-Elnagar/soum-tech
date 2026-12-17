import { notFound } from "next/navigation";

import { DashboardPagination } from "@/features/protected/dashboard/shared/components/dashboard-pagination";

import {
  getAuctionDetails,
  getAuctionProperties,
} from "../../services/auction-details-admin.service";
import {
  buildAuctionDetailsHref,
  parseAuctionDetailsSearchParams,
} from "../../utils/auction-details-search-params";

import { AuctionBanner } from "./auction-banner";
import { AuctionExportActions } from "./auction-export-actions";
import { AuctionStats } from "./auction-stats";
import { PropertiesSection } from "./properties-section";

import type { RawSearchParams } from "../../utils/auctions-search-params";

type AuctionDetailsPageProps = {
  auctionId: string;
  searchParams: RawSearchParams;
};

export async function AuctionDetailsPage({
  auctionId,
  searchParams,
}: AuctionDetailsPageProps) {
  const { page } = parseAuctionDetailsSearchParams(searchParams);

  const [details, properties] = await Promise.all([
    getAuctionDetails(auctionId),
    getAuctionProperties({ auctionId, page }),
  ]);

  if (!details) notFound();

  return (
    <div className="space-y-6">
      <AuctionBanner details={details} />

      <AuctionStats stats={details.stats} />

      <AuctionExportActions auctionId={auctionId} />

      {/* key remounts the table on page change so its local state resets */}
      <PropertiesSection
        key={properties.page}
        auctionId={auctionId}
        properties={properties.items}
      >
        <DashboardPagination
          page={properties.page}
          pageCount={properties.pageCount}
          buildHref={(nextPage) => buildAuctionDetailsHref(auctionId, nextPage)}
          className="border-t border-gray-200 px-6 py-4"
        />
      </PropertiesSection>
    </div>
  );
}
