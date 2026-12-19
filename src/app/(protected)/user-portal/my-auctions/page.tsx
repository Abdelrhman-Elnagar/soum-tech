import { MyAuctionsPage } from "@/app/(protected)/user-portal/my-auctions/components/my-auctions-page;

import type { RawSearchParams } from "@/app/(protected)/user-portal/my-auctions/utils/my-auctions-search-params;

export default async function MyAuctionsRoute({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return <MyAuctionsPage searchParams={await searchParams} />;
}
