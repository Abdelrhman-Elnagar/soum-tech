
import { mockAuctions } from "./auction.mock";
import type { Auction, AuctionStatus } from "../types/auction.types";

export async function getAuctions(): Promise<Auction[]> {
  return mockAuctions;
}

export async function getAuctionsByStatus(
  status: AuctionStatus,
): Promise<Auction[]> {
  const auctions = await getAuctions();

  return auctions.filter((auction) => auction.status === status);
}

export async function getFeaturedAuctions(
  limit = 4,
): Promise<Auction[]> {
  const auctions = await getAuctions();

  return auctions.slice(0, limit);
}
