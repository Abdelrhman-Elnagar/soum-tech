import { AuctionsPage } from "@/features/protected/dashboard/admin-panel/auctions/components/auctions-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/auctions/utils/auctions-search-params";

type AdminAuctionsRouteProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminAuctionsRoute({
  searchParams,
}: AdminAuctionsRouteProps) {
  return <AuctionsPage searchParams={await searchParams} />;
}
