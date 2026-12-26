import { RegisteredAuctionsPage } from "@/features/protected/dashboard/user-panel/registered-auctions/components/registered-auctions-page";

import type { RawSearchParams } from "@/features/protected/dashboard/user-panel/registered-auctions/utils/registered-auctions-search-params";

export default async function RegisteredAuctionsRoute({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return <RegisteredAuctionsPage searchParams={await searchParams} />;
}
