import { AuctionDetailsPage } from "@/features/protected/dashboard/admin-panel/auctions/components/auction-details/auction-details-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/auctions/utils/auctions-search-params";

type AdminAuctionDetailsRouteProps = {
  params: Promise<{ "auction-id": string }>;
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminAuctionDetailsRoute({
  params,
  searchParams,
}: AdminAuctionDetailsRouteProps) {
  const { "auction-id": auctionId } = await params;

  return (
    <AuctionDetailsPage
      auctionId={auctionId}
      searchParams={await searchParams}
    />
  );
}
