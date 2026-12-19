import { Suspense } from "react";
import { notFound } from "next/navigation";

import { AuctionsPagination } from "@/features/website/auction/components/auctions-pagination";
import { parseAuctionPage } from "@/features/website/auction/utils/auction-search-params";
import {
  AUCTIONS_BREADCRUMB,
  WebsiteBreadcrumb,
} from "@/features/website/shared/website-breadcrumb";

import { getAuctionAssetsPage, getAuctionById } from "../services/auction-details.service";
import { ASSETS_PAGE_SIZE, parseAssetsView } from "../utils/assets-view";
import { AssetCards } from "./assets-cards";
import { AssetsTable } from "./assets-table";
import { AssetsToolbar } from "./assets-toolbar";
import { AuctionDetailsHeader } from "./auction-details-header";

export type AuctionDetailsParams = Promise<{ "auction-id": string }>;

export type AuctionDetailsSearchParams = Promise<{
  view?: string | string[];
  page?: string | string[];
}>;

function PageTitle() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-8 pt-6 sm:px-6 sm:pt-8 lg:px-10">
      <h1 className="text-2xl font-bold text-[#101D3A]">المزادات</h1>
      <div className="mt-2 h-[3px] w-7 rounded-full bg-[#EEA820]" />
    </section>
  );
}

function DetailsSkeleton() {
  return (
    <>
      <PageTitle />

      <div className="h-[110px] animate-pulse bg-gray-100" />

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 h-10 w-64 animate-pulse rounded-lg bg-gray-100" />
        <div className="h-[420px] animate-pulse rounded-xl bg-gray-100" />
      </div>
    </>
  );
}

async function AuctionDetailsContent({
  params,
  searchParams,
}: {
  params: AuctionDetailsParams;
  searchParams: AuctionDetailsSearchParams;
}) {
  const [{ "auction-id": auctionId }, { view: rawView, page: rawPage }] =
    await Promise.all([params, searchParams]);

  const auction = await getAuctionById(auctionId);

  if (!auction) notFound();

  const view = parseAssetsView(rawView);
  const result = await getAuctionAssetsPage(
    auction,
    parseAuctionPage(rawPage),
    ASSETS_PAGE_SIZE[view],
  );
  const basePath = `/auctions/${auction.id}/assets`;

  const pagination = (className?: string) => (
    <AuctionsPagination
      currentPage={result.currentPage}
      totalPages={result.totalPages}
      basePath={basePath}
      query={{ view }}
      className={className}
    />
  );

  return (
    <>
      <WebsiteBreadcrumb
        items={[AUCTIONS_BREADCRUMB, { label: auction.title }]}
      />

      <PageTitle />

      <AuctionDetailsHeader auction={auction} />

      <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
        <AssetsToolbar view={view} basePath={basePath} auctionId={auction.id} />

        {result.items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
            <p className="text-sm text-gray-500">
              لا توجد أصول في هذا المزاد حاليًا.
            </p>
          </div>
        ) : view === "cards" ? (
          <>
            <AssetCards assets={result.items} />
            {pagination()}
          </>
        ) : (
          // The list keeps its pagination inside the card, as in the Figma.
          <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-[0_2px_14px_rgba(16,29,58,0.08)]">
            <AssetsTable assets={result.items} status={auction.status} />
            {pagination("border-t border-gray-100 px-4 py-4")}
          </div>
        )}
      </section>
    </>
  );
}

export function AuctionDetailsPage({
  params,
  searchParams,
}: {
  params: AuctionDetailsParams;
  searchParams: AuctionDetailsSearchParams;
}) {
  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <AuctionDetailsContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
