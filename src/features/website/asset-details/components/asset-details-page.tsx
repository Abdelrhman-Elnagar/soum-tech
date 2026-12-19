import { Suspense } from "react";
import { notFound } from "next/navigation";

import {
  AUCTIONS_BREADCRUMB,
  WebsiteBreadcrumb,
} from "@/features/website/shared/website-breadcrumb";

import { getAssetDetails } from "../services/asset-details.service";
import { AssetAuthorityCard } from "./asset-authority-card";
import { AssetMainCard } from "./asset-main-card";
import { AssetSpecsCard } from "./asset-specs-card";
import { RegistrantsTable } from "./registrants-table";
import { TopBiddersTable } from "./top-bidders-table";

export type AssetDetailsParams = Promise<{
  "auction-id": string;
  "asset-id": string;
}>;

// The registrants list shows phones and national IDs, so it must never be
// public. TODO: replace with a real permission check (auction owner / admin).
const CAN_VIEW_REGISTRANTS = true;

const cardShadow = "shadow-[0_2px_14px_rgba(16,29,58,0.08)]";
const container = "mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-6 lg:px-10";

function AssetDetailsSkeleton() {
  return (
    <section className={container}>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="h-[900px] animate-pulse rounded-xl bg-gray-100" />
        <div className="h-[900px] animate-pulse rounded-xl bg-gray-100" />
      </div>
    </section>
  );
}

async function AssetDetailsContent({ params }: { params: AssetDetailsParams }) {
  const { "auction-id": auctionId, "asset-id": assetId } = await params;
  const details = await getAssetDetails(auctionId, assetId);

  if (!details) notFound();

  const { asset } = details;

  return (
    <>
      <WebsiteBreadcrumb
        items={[
          AUCTIONS_BREADCRUMB,
          // the auction has no page of its own, its assets list is the closest
          {
            label: details.auction.title,
            href: `/auctions/${details.auction.id}/assets`,
          },
          { label: asset.name },
        ]}
      />

      <section className={container}>
        {/* Two columns only from 1280px; below that the cards stack */}
        <div className="grid items-start gap-6 xl:grid-cols-2">
          <AssetMainCard details={details} />

          <div className={`space-y-4 rounded-xl bg-white p-4 ${cardShadow}`}>
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <AssetAuthorityCard
                auction={details.auction}
                falLicenseNumber={details.falLicenseNumber}
                auctionApprovalNumber={details.auctionApprovalNumber}
              />
              <TopBiddersTable assetId={asset.id} bidders={details.topBidders} />
            </section>

            <AssetSpecsCard description={details.description} specs={details.specs} />

            {CAN_VIEW_REGISTRANTS && (
              <RegistrantsTable assetId={asset.id} registrants={details.registrants} />
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function AssetDetailsPage({ params }: { params: AssetDetailsParams }) {
  return (
    <Suspense fallback={<AssetDetailsSkeleton />}>
      <AssetDetailsContent params={params} />
    </Suspense>
  );
}
