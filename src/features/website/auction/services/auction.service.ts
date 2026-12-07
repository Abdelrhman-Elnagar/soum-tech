import { mockAuctions } from "./auction.mock";
import type { Auction, AuctionStatus } from "../types/auction.types";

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

export async function getFeaturedAuctions(limit = 4): Promise<Auction[]> {
  const auctions = await getAuctions();

  return auctions.slice(0, limit);
}