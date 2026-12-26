import { getAuctions } from "@/features/website/auction/services/auction.service";

import { bidRecordsMock } from "../data/current-bids.mock";

import type { ExportFormat } from "@/features/protected/dashboard/shared/types/export.types";
import type { PaginatedResult } from "@/features/protected/dashboard/shared/types/pagination.types";
import type { CurrentBid } from "../types/current-bids.types";

// Mock service - سيتم استبداله بالـ Backend API لاحقًا (نفس الـ signatures).

const PAGE_SIZE = 8;

export async function getCurrentBids({
  page,
}: {
  page: number;
}): Promise<PaginatedResult<CurrentBid>> {
  const auctions = new Map((await getAuctions()).map((a) => [a.id, a]));

  const all = bidRecordsMock.flatMap<CurrentBid>((bid) => {
    const auction = auctions.get(bid.auctionId);
    if (!auction) return [];

    return [
      {
        auctionId: auction.id,
        auctionName: auction.title,
        myBid: bid.amount,
        highestBid: auction.currentPrice,
        endDate: auction.endDate,
        status: bid.isRejected ? "rejected" : auction.status === "ended" ? "ended" : "ongoing",
      },
    ];
  });

  const pageCount = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: all.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    page: current,
    pageCount,
    total: all.length,
  };
}

export async function exportCurrentBids(format: ExportFormat) {
  console.log("Export current bids:", { format });
}
