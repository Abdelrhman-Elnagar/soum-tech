import { getAuctions } from "@/features/website/auction/services/auction.service";
import type { Auction } from "@/features/website/auction/types/auction.types";

import type {
  AssetsExportFormat,
  AssetsView,
  AuctionAssetsPage,
} from "../types/auction-asset.types";
import { buildAuctionAssets } from "./auction-asset.mock";

export async function getAuctionById(id: string): Promise<Auction | null> {
  const auctions = await getAuctions();

  return auctions.find((auction) => auction.id === id) ?? null;
}

export async function getAuctionAssetsPage(
  auction: Auction,
  page: number,
  pageSize: number,
): Promise<AuctionAssetsPage> {
  const all = buildAuctionAssets(auction);
  const totalPages = Math.max(1, Math.ceil(all.length / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: all.slice(start, start + pageSize),
    total: all.length,
    totalPages,
    currentPage,
  };
}

export async function exportAuctionAssets(
  auctionId: string,
  format: AssetsExportFormat,
  view: AssetsView,
): Promise<void> {
  // TODO: replace with the real export endpoint (download the file)
  console.log("Export auction assets:", { auctionId, format, view });
}
