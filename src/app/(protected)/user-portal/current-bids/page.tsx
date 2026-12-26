import { CurrentBidsPage } from "@/features/protected/dashboard/user-panel/current-bids/components/current-bids-page";

import type { RawSearchParams } from "@/features/protected/dashboard/user-panel/current-bids/utils/current-bids-search-params";

export default async function CurrentBidsRoute({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return <CurrentBidsPage searchParams={await searchParams} />;
}
