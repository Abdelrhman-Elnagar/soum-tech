import { mockAuctions } from "./auction.mock";
import type { Auction, AuctionStatus } from "../types/auction.types";

export type AuctionsPageResult = {
  items: Auction[];
  total: number;
  totalPages: number;
  currentPage: number;
};

export async function getAuctions(): Promise<Auction[]> {
  return mockAuctions;
}

export async function getAuctionsByStatus(
  status: AuctionStatus,
  limit?: number,
): Promise<Auction[]> {
  const auctions = await getAuctions();
  const filtered = auctions.filter((auction) => auction.status === status);

  return limit ? filtered.slice(0, limit) : filtered;
}

export async function getAuctionsPage(
  status: AuctionStatus,
  page: number,
  pageSize = 8,
): Promise<AuctionsPageResult> {
  const all = await getAuctionsByStatus(status);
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

export async function getFeaturedAuctions(limit = 4): Promise<Auction[]> {
  const auctions = await getAuctions();

  return auctions.slice(0, limit);
}