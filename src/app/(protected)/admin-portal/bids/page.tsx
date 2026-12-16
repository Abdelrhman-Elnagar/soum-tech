import { BidsPage } from "@/features/protected/dashboard/admin-panel/bids/components/bids-page";

import type { RawSearchParams } from "@/features/protected/dashboard/admin-panel/bids/utils/bids-search-params";

type AdminBidsRouteProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function AdminBidsRoute({
  searchParams,
}: AdminBidsRouteProps) {
  return <BidsPage searchParams={await searchParams} />;
}