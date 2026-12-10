
import { mockAssets } from "./auction-assets.mock";
import type { Asset } from "../types/asset.types";

export type AuctionAssetsPageResult = {
  items: Asset[];
  total: number;
  totalPages: number;
  currentPage: number;
};

export async function getAuctionAssets(
  auctionId: string,
): Promise<Asset[]> {
  // TODO: Replace mock data with API request using auctionId.
  void auctionId;

  return mockAssets;
}

export async function getAuctionAssetsPage(
  auctionId: string,
  page: number,
  pageSize = 8,
): Promise<AuctionAssetsPageResult> {
  const assets = await getAuctionAssets(auctionId);

  const total = assets.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: assets.slice(start, start + pageSize),
    total,
    totalPages,
    currentPage,
  };
}
