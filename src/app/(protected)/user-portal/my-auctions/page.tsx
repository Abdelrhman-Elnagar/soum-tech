import { MyAuctionsPage } from "@/features/protected/dashboard/user-panel/my-auctions/components/my-auctions-page";

import type { RawSearchParams } from "@/features/protected/dashboard/user-panel/my-auctions/utils/my-auctions-search-params";

export default async function MyAuctionsRoute({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return <MyAuctionsPage searchParams={await searchParams} />;
}
