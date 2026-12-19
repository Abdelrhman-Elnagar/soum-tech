import { JoinAuctionButton } from "@/features/website/auction-details/components/join-auction-button";

import type { AssetDetails } from "../types/asset-details.types";
import { AssetBidPanel } from "./asset-bid-panel";
import { AssetGallery } from "./asset-gallery";
import { AssetPriceSummary } from "./asset-price-summary";
import { AssetStats } from "./asset-stats";
import { AssetStatusPanel } from "./asset-status-panel";
import { SectionTitle } from "./section-title";

const linkButton =
  "flex h-12 items-center justify-center rounded-lg bg-[#EEA820] text-base font-semibold xl:h-[60px] xl:text-lg text-white transition-colors hover:bg-[#d9930c]";

export function AssetMainCard({ details }: { details: AssetDetails }) {
  const { asset } = details;

  return (
    <section className="space-y-5 rounded-xl bg-white p-3 shadow-[0_2px_14px_rgba(16,29,58,0.08)]">
      <header className="flex items-center justify-between gap-4 pt-2">
        <h1 className="text-lg font-bold text-[#101D3A] xl:text-xl">
          {asset.name}{" "}
          <span className="text-sm font-normal text-gray-400">({asset.city})</span>
        </h1>

        <JoinAuctionButton assetId={asset.id} assetName={asset.name} />
      </header>

      <div className="flex items-center justify-between gap-4">
        <SectionTitle>معرض الصور</SectionTitle>

        <p className="text-sm font-bold text-[#101D3A]">
          رقم التواصل: <span dir="ltr">{details.contactPhone}</span>
        </p>
      </div>

      <AssetGallery images={details.images} alt={asset.name} />

      <AssetStatusPanel
        status={asset.status}
        startDate={asset.startDate}
        endDate={asset.endDate}
      />

      <AssetPriceSummary
        currentPrice={asset.currentPrice}
        breakdown={details.priceBreakdown}
      />

      <AssetStats
        entryDeposit={asset.entryDeposit}
        bidStep={details.bidStep}
        bidsCount={asset.bidsCount}
      />

      <AssetBidPanel
        assetId={asset.id}
        status={asset.status}
        endDate={asset.endDate}
        currentPrice={asset.currentPrice}
        bidStep={details.bidStep}
        breakdown={details.priceBreakdown}
      />

      <div className="grid grid-cols-2 gap-4 xl:gap-5">
        <a href={details.locationUrl} target="_blank" rel="noopener noreferrer" className={linkButton}>
          الموقع
        </a>
        <a href={details.profileUrl} target="_blank" rel="noopener noreferrer" className={linkButton}>
          الملف التعريفي
        </a>
      </div>
    </section>
  );
}
