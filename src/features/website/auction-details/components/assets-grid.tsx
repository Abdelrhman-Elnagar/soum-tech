
import type { Asset } from "../types/asset.types";
import { AssetCard } from "./asset-card";

type AssetsGridProps = {
  assets: Asset[];
  auctionId: string;
};

export function AssetsGrid({ assets, auctionId }: AssetsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {assets.map((asset) => (
        <AssetCard
          key={asset.id}
          asset={asset}
          auctionId={auctionId}
        />
      ))}
    </div>
  );
}
