import { buildAuctionAssets } from "@/features/website/auction-details/services/auction-asset.mock";
import { getAuctionById } from "@/features/website/auction-details/services/auction-details.service";
import type { AssetsExportFormat } from "@/features/website/auction-details/types/auction-asset.types";

import type { AssetDetails, AssetExportSection } from "../types/asset-details.types";
import { buildAssetDetails } from "./asset-details.mock";

export async function getAssetDetails(
  auctionId: string,
  assetId: string,
): Promise<AssetDetails | null> {
  const auction = await getAuctionById(auctionId);
  if (!auction) return null;

  const asset = buildAuctionAssets(auction).find((item) => item.id === assetId);
  if (!asset) return null;

  return buildAssetDetails(auction, asset);
}

export async function placeBid(
  assetId: string,
  amount: number,
): Promise<{ success: boolean }> {
  // TODO: replace with the real bid endpoint (needs a logged-in, registered bidder)
  console.log("Place bid:", { assetId, amount });
  return { success: true };
}

export async function exportAssetSection(
  assetId: string,
  section: AssetExportSection,
  format: AssetsExportFormat,
): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export asset section:", { assetId, section, format });
}
