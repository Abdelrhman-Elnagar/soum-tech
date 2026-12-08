import type { AuctionStatus } from "../types/auction.types";

const validTabs: AuctionStatus[] = ["ongoing", "upcoming", "ended"];

export function parseAuctionTab(value?: string | string[]): AuctionStatus {
  const tab = Array.isArray(value) ? value[0] : value;

  return validTabs.includes(tab as AuctionStatus)
    ? (tab as AuctionStatus)
    : "ongoing";
}

export function parseAuctionPage(value?: string | string[]): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number.parseInt(raw ?? "", 10);

  return Number.isFinite(page) && page > 0 ? page : 1;
}